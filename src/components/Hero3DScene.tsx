import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sparkles } from "@react-three/drei";
import { ArrowRight, RotateCcw, Star } from "lucide-react";
import { useLang } from "../i18n";
import type { DictKey } from "../i18n";
import { Reveal, scrollToId, useColomboTime } from "../lib/motion";
import type { ServiceId } from "../data";

/* ------------------------------------------------------------------ */
/* shared mutable state (module level so the Canvas can read it)       */
/* ------------------------------------------------------------------ */
const heroScroll = { p: 0 };
const spinKick = { v: 0 };

export type LayerId = "enamel" | "dentin" | "pulp" | "root";

const LAYERS: { id: LayerId; key: DictKey; dot: string }[] = [
  { id: "enamel", key: "layer.enamel", dot: "#a7f3d0" },
  { id: "dentin", key: "layer.dentin", dot: "#e0c26e" },
  { id: "pulp", key: "layer.pulp", dot: "#fb7185" },
  { id: "root", key: "layer.root", dot: "#d9c9a5" },
];

/* ------------------------------------------------------------------ */
/* shaders                                                             */
/* ------------------------------------------------------------------ */
const ENAMEL_VERT = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vW;
  varying float vY;
  void main() {
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = -mv.xyz;
    vW = (modelMatrix * vec4(position, 1.0)).xyz;
    vY = position.y;
    gl_Position = projectionMatrix * mv;
  }
`;

const ENAMEL_FRAG = /* glsl */ `
  uniform float uTime;
  uniform float uGhost;
  uniform float uActive;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vW;
  varying float vY;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(vV);
    float ndv = max(dot(N, V), 0.0);
    float fres = pow(1.0 - ndv, 2.6);

    vec3 L = normalize(vec3(0.55, 0.8, 0.6));
    float diff = max(dot(N, L), 0.0);

    /* fake sub-surface back-scatter through the enamel */
    vec3 H = normalize(L + N * 0.7);
    float sss = pow(clamp(dot(V, -H), 0.0, 1.0), 2.0) * 0.85;

    vec3 base = mix(vec3(0.60, 0.77, 0.80), vec3(0.96, 0.985, 0.99), diff * 0.75 + 0.3);
    base += sss * vec3(0.34, 0.86, 0.72) * (0.35 + 0.75 * uActive);

    /* warmer hue toward the cervical neck */
    float cerv = smoothstep(0.2, -0.75, vY);
    base = mix(base, base * vec3(1.0, 0.93, 0.85), cerv * 0.55);

    vec3 col = base + fres * mix(vec3(0.40, 0.83, 0.72), vec3(0.78, 1.0, 0.92), uActive) * (0.8 + 0.8 * uActive);

    /* diamond + gold micro glints */
    vec2 cell = floor(vW.xy * 26.0);
    float rnd = hash(cell);
    float tw = 0.5 + 0.5 * sin(uTime * (3.0 + rnd * 5.0) + rnd * 40.0);
    float glint = step(0.93, rnd) * pow(tw, 6.0) * smoothstep(0.3, 0.9, ndv);
    vec3 glintCol = mix(vec3(1.0, 0.82, 0.38), vec3(0.85, 1.0, 1.0), step(0.5, fract(rnd * 13.0)));
    col += glint * glintCol * (0.7 + 1.5 * uActive);

    float alpha = mix(0.97, 0.30, uGhost) + fres * 0.22;
    gl_FragColor = vec4(col, alpha);
  }
`;

/* ------------------------------------------------------------------ */
/* geometry helpers                                                    */
/* ------------------------------------------------------------------ */
const CROWN_PROFILE: [number, number][] = [
  [0.001, 1.62], [0.30, 1.60], [0.55, 1.50], [0.76, 1.30], [0.90, 1.02],
  [0.97, 0.66], [0.99, 0.24], [0.93, -0.14], [0.80, -0.42], [0.66, -0.58], [0.55, -0.66],
];

function lathe(scaleX: number, scaleY: number, offsetY: number, segs = 48) {
  const pts = CROWN_PROFILE.map(([x, y]) => new THREE.Vector2(Math.max(0.001, x * scaleX), y * scaleY + offsetY));
  return new THREE.LatheGeometry(pts, segs);
}

function radialTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/* ------------------------------------------------------------------ */
/* tooth rig                                                           */
/* ------------------------------------------------------------------ */
const scratch = {
  vec: new THREE.Vector3(),
  dir: new THREE.Vector3(),
  pointer: new THREE.Vector2(),
};

function ToothRig({ active }: { active: LayerId }) {
  const { size, camera } = useThree();
  const desktop = size.width > 860;

  const group = useRef<THREE.Group>(null!);
  const pulse = useRef<THREE.Mesh>(null!);
  const ringA = useRef<THREE.Mesh>(null!);
  const ringB = useRef<THREE.Mesh>(null!);
  const rotAccum = useRef(0);
  const rot = useRef({ x: 0, y: 0 });

  const geos = useMemo(() => {
    const enamel = lathe(1, 1, 0);
    const dentin = lathe(0.85, 0.95, -0.02);
    const pulp = lathe(0.42, 0.78, -0.1, 32);
    const canal = new THREE.CylinderGeometry(0.055, 0.04, 1.15, 10);
    const mkRoot = (sx: number) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.3 * sx, -0.45, 0),
        new THREE.Vector3(0.42 * sx, -0.95, 0.05),
        new THREE.Vector3(0.46 * sx, -1.45, -0.02),
        new THREE.Vector3(0.36 * sx, -1.9, 0),
      ]);
      return new THREE.TubeGeometry(curve, 22, 0.155, 10);
    };
    const tip = new THREE.ConeGeometry(0.15, 0.36, 10);
    return { enamel, dentin, pulp, canal, rootL: mkRoot(-1), rootR: mkRoot(1), tip };
  }, []);

  const mats = useMemo(() => {
    const enamel = new THREE.ShaderMaterial({
      vertexShader: ENAMEL_VERT,
      fragmentShader: ENAMEL_FRAG,
      uniforms: { uTime: { value: 0 }, uGhost: { value: 0 }, uActive: { value: 1 } },
      transparent: true,
      depthWrite: false,
    });
    const dentin = new THREE.MeshStandardMaterial({
      color: "#ead9ac", roughness: 0.5, metalness: 0.04, transparent: true, opacity: 0.9,
      emissive: new THREE.Color("#d4af37"), emissiveIntensity: 0,
    });
    const pulp = new THREE.MeshStandardMaterial({
      color: "#ef5d77", roughness: 0.35, metalness: 0.02, transparent: true, opacity: 0.9,
      emissive: new THREE.Color("#fb7185"), emissiveIntensity: 0,
    });
    const root = new THREE.MeshStandardMaterial({
      color: "#d9c29a", roughness: 0.62, metalness: 0.02, transparent: true, opacity: 0.9,
      emissive: new THREE.Color("#34d399"), emissiveIntensity: 0,
    });
    return { enamel, dentin, pulp, root };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);

    /* --- layer focus animation ------------------------------------ */
    const eu = mats.enamel.uniforms;
    eu.uTime.value = t;
    const ghostTarget = active === "enamel" ? 0 : 0.92;
    eu.uGhost.value += (ghostTarget - eu.uGhost.value) * (1 - Math.exp(-7 * d));
    const activeTarget = active === "enamel" ? 1 : 0;
    eu.uActive.value += (activeTarget - eu.uActive.value) * (1 - Math.exp(-7 * d));

    const inner: [THREE.MeshStandardMaterial, LayerId][] = [
      [mats.dentin, "dentin"], [mats.pulp, "pulp"], [mats.root, "root"],
    ];
    for (const [m, id] of inner) {
      const focus = active === id;
      const oTarget = focus ? 1 : active === "enamel" ? 0.55 : 0.16;
      m.opacity += (oTarget - m.opacity) * (1 - Math.exp(-8 * d));
      const eTarget = focus ? 0.5 + Math.sin(t * 3.2) * 0.22 : 0;
      m.emissiveIntensity += (eTarget - m.emissiveIntensity) * (1 - Math.exp(-9 * d));
    }

    /* --- rotation: idle spin + pointer tilt + scroll + kick -------- */
    spinKick.v *= Math.exp(-1.6 * d);
    rotAccum.current += (0.14 + spinKick.v) * d;
    const p = heroScroll.p;
    const ty = rotAccum.current + scratch.pointer.x * 0.32 + p * 1.15;
    const tx = 0.06 + scratch.pointer.y * 0.16;
    const k = 1 - Math.exp(-5.5 * d);
    rot.current.y += (ty - rot.current.y) * k;
    rot.current.x += (tx - rot.current.x) * k;
    group.current.rotation.set(rot.current.x, rot.current.y, Math.sin(t * 0.5) * 0.02);
    group.current.position.y = (desktop ? 0.12 : -0.1) + Math.sin(t * 0.9) * 0.07;

    /* --- scroll-driven camera zoom --------------------------------- */
    const baseZ = desktop ? 6.6 : 7.4;
    camera.position.z += (baseZ - p * (desktop ? 1.5 : 1.0) - camera.position.z) * (1 - Math.exp(-6 * d));
    camera.lookAt(desktop ? 0.85 : 0, desktop ? 0.1 : -0.1, 0);

    /* --- scan base -------------------------------------------------- */
    const phase = (t % 2.4) / 2.4;
    if (pulse.current) {
      const s = 1 + phase * 0.85;
      pulse.current.scale.set(s, s, 1);
      (pulse.current.material as THREE.MeshBasicMaterial).opacity = 0.55 * (1 - phase);
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.22;
    if (ringB.current) ringB.current.rotation.z = -t * 0.14;
  });

  const hotspot = (id: LayerId, pos: [number, number, number]) => (
    <Html key={id} position={pos} center distanceFactor={7} zIndexRange={[30, 10]}>
      <HotspotDot id={id} active={active === id} />
    </Html>
  );

  return (
    <>
      <group
        ref={group}
        position={[desktop ? 1.35 : 0, 0.12, 0]}
        scale={desktop ? 1.02 : 0.72}
      >
        {/* inner layers first (write depth), enamel shell last */}
        <mesh geometry={geos.dentin} material={mats.dentin} />
        <mesh geometry={geos.pulp} material={mats.pulp} />
        <mesh geometry={geos.canal} material={mats.pulp} position={[0, -1.0, 0]} />
        <mesh geometry={geos.rootL} material={mats.root} />
        <mesh geometry={geos.rootR} material={mats.root} />
        <mesh geometry={geos.tip} material={mats.root} position={[-0.36, -2.06, 0]} rotation={[Math.PI, 0, 0.18]} />
        <mesh geometry={geos.tip} material={mats.root} position={[0.36, -2.06, 0]} rotation={[Math.PI, 0, -0.18]} />
        <mesh geometry={geos.enamel} material={mats.enamel} renderOrder={10} />

        {hotspot("enamel", [1.0, 0.78, 0.3])}
        {hotspot("dentin", [-0.7, 0.08, 0.62])}
        {hotspot("pulp", [0.34, -0.4, 0.34])}
        {hotspot("root", [0.52, -1.35, 0.24])}
      </group>

      {/* holographic scan base */}
      <group position={[desktop ? 1.35 : 0, desktop ? -2.32 : -1.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={ringA}>
          <ringGeometry args={[1.45, 1.5, 72]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={ringB}>
          <ringGeometry args={[1.88, 1.9, 72]} />
          <meshBasicMaterial color="#34d399" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh ref={pulse}>
          <ringGeometry args={[1.44, 1.47, 72]} />
          <meshBasicMaterial color="#6ee7b7" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <circleGeometry args={[2.5, 48]} />
          <meshBasicMaterial color="#059669" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      </group>
    </>
  );
}

function HotspotDot({ id, active }: { id: LayerId; active: boolean }) {
  const { t } = useLang();
  return (
    <div style={{ pointerEvents: "none" }} className="flex items-center gap-2">
      <button
        onClick={() => setLayer(id)}
        onPointerEnter={() => setLayer(id)}
        style={{ pointerEvents: "auto" }}
        className={`hotspot-dot ${active ? "hotspot-ring active" : ""}`}
        aria-label={t(`layer.${id}` as DictKey)}
      >
        <svg viewBox="0 0 10 10" className="h-2 w-2 fill-current"><circle cx="5" cy="5" r="4" /></svg>
      </button>
      {active && <span className="hotspot-label">{t(`layer.${id}` as DictKey)}</span>}
    </div>
  );
}

/* layer state lives above the Canvas so DOM chips + 3D share it */
let setLayer: (id: LayerId) => void = () => {};

/* ------------------------------------------------------------------ */
/* cursor-reactive mint particles                                      */
/* ------------------------------------------------------------------ */
function MintParticles({ count }: { count: number }) {
  const { camera } = useThree();
  const ref = useRef<THREE.Points>(null!);

  const sprite = useMemo(() => radialTexture(), []);
  const data = useMemo(() => {
    const home = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      home[i * 3] = (Math.random() - 0.5) * 8.6;
      home[i * 3 + 1] = -2.6 + Math.random() * 5.6;
      home[i * 3 + 2] = -1.6 + Math.random() * 2.8;
    }
    pos.set(home);
    return { home, pos, vel };
  }, [count]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    /* pointer → world point on the z=0 plane */
    scratch.vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(camera);
    scratch.dir.copy(scratch.vec).sub(camera.position).normalize();
    const tt = -camera.position.z / scratch.dir.z;
    const px = camera.position.x + scratch.dir.x * tt;
    const py = camera.position.y + scratch.dir.y * tt;

    const { home, pos, vel } = data;
    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const dx = pos[ix] - px;
      const dy = pos[ix + 1] - py;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 1.25 && dist > 0.0001) {
        const f = (1 - dist / 1.25) * 26 * d;
        vel[ix] += (dx / dist) * f;
        vel[ix + 1] += (dy / dist) * f;
      }
      vel[ix] += (home[ix] - pos[ix]) * 0.9 * d;
      vel[ix + 1] += (home[ix + 1] - pos[ix + 1]) * 0.9 * d;
      vel[ix + 2] += (home[ix + 2] - pos[ix + 2]) * 0.9 * d;
      vel[ix] *= Math.exp(-2.2 * d);
      vel[ix + 1] *= Math.exp(-2.2 * d);
      vel[ix + 2] *= Math.exp(-2.2 * d);
      pos[ix] += vel[ix] * d * 8;
      pos[ix + 1] += vel[ix + 1] * d * 8 + Math.sin(t * 0.8 + i) * 0.0012;
      pos[ix + 2] += vel[ix + 2] * d * 8;
    }
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref} frustumCulled={false} renderOrder={20}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.085}
        map={sprite}
        color="#6ee7b7"
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* the hero section itself                                             */
/* ------------------------------------------------------------------ */
export default function Hero3DScene({ onBook }: { onBook: (s?: ServiceId) => void }) {
  const { t } = useLang();
  const [active, setActive] = useState<LayerId>("enamel");
  const [coarse] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 860px), (pointer: coarse)").matches : false
  );
  const colomboTime = useColomboTime();
  setLayer = setActive;

  useEffect(() => {
    const onScroll = () => {
      heroScroll.p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.92)));
    };
    const onMove = (e: PointerEvent) => {
      scratch.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scratch.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const mqKeys: DictKey[] = ["mq.1", "mq.2", "mq.3", "mq.4", "mq.5", "mq.6"];

  return (
    <>
      <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink-950 text-diamond">
        {/* layered ambient background */}
        <div className="dark-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-[60rem] w-[60rem] rounded-full bg-mint-600/14 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[46rem] w-[46rem] rounded-full bg-ink-600/25 blur-[120px]" />
        <div className="pointer-events-none absolute right-[8%] top-[16%] h-64 w-64 rounded-full bg-gold-500/8 blur-[90px]" />

        {/* 3D canvas */}
        <div className="absolute inset-x-0 bottom-0 top-[38svh] md:inset-0">
          <Canvas
            dpr={coarse ? [1, 1.6] : [1, 2]}
            camera={{ position: [0, 0.15, 6.6], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          >
            <ambientLight intensity={0.55} />
            <directionalLight position={[3, 5, 4]} intensity={1.15} />
            <pointLight position={[-4, -1, -2]} intensity={0.9} color="#34d399" />
            <pointLight position={[4, 2, -3]} intensity={0.55} color="#e0c26e" />
            <ToothRig active={active} />
            <MintParticles count={coarse ? 130 : 260} />
            <Sparkles count={70} scale={[7, 4.5, 3]} size={2.4} speed={0.32} opacity={0.55} color="#e0c26e" />
            <Sparkles count={90} scale={[8, 5, 3.4]} size={1.6} speed={0.22} opacity={0.4} color="#6ee7b7" />
          </Canvas>
        </div>

        {/* mobile scrim for legibility */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[52svh] bg-gradient-to-b from-ink-950/70 via-transparent to-transparent md:hidden" />

        {/* copy */}
        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col px-4 pb-8 pt-24 md:px-6 md:pt-32">
          <div className="max-w-2xl">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 rounded-full border border-mint-400/25 bg-ink-900/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-mint-300 backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
                </span>
                {t("hero.eyebrow")}
              </p>
            </Reveal>

            <h1 className="font-display mt-6 text-[13.5vw] font-semibold leading-[0.95] tracking-tight md:text-7xl lg:text-[5.6rem]">
              <Reveal as="span" delay={0.08} className="block">{t("hero.t1")}</Reveal>
              <Reveal as="span" delay={0.2} className="block italic text-mint-400">{t("hero.t2")}</Reveal>
            </h1>

            <Reveal delay={0.32}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-diamond/70 md:text-base">{t("hero.sub")}</p>
            </Reveal>

            <Reveal delay={0.42}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  onClick={() => onBook()}
                  className="group inline-flex items-center gap-2 rounded-full bg-mint-500 px-7 py-4 text-sm font-extrabold text-ink-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-mint-400 hover:shadow-glow-mint"
                >
                  {t("nav.book")}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => scrollToId("transform")}
                  className="inline-flex items-center gap-2 rounded-full border border-diamond/20 px-7 py-4 text-sm font-bold text-diamond/85 transition-all duration-300 hover:border-mint-400/60 hover:text-mint-300"
                >
                  {t("hero.cta2")}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.52}>
              <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-diamond/10 pt-6">
                {[t("hero.stat1"), t("hero.stat2"), t("hero.stat3")].map((s, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    {i === 1 ? (
                      <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
                    )}
                    <dd className="text-[13px] font-semibold text-diamond/75">{s}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* anatomy layer chips */}
            <Reveal delay={0.6}>
              <div className="mt-8 max-w-xl rounded-2xl border border-diamond/10 bg-ink-900/55 p-4 backdrop-blur-md">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-diamond/50">{t("hero.anatomy")}</p>
                  <button
                    onClick={() => {
                      setActive("enamel");
                      spinKick.v = 3.2;
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-diamond/15 px-3 py-1.5 text-[11px] font-bold text-diamond/70 transition-colors hover:border-mint-400/50 hover:text-mint-300"
                  >
                    <RotateCcw className="h-3 w-3" /> {t("hero.reset")}
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LAYERS.map((l) => (
                    <button
                      key={l.id}
                      onClick={() => {
                        setActive(l.id);
                        spinKick.v = 1.4;
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-bold transition-all duration-300 ${
                        active === l.id
                          ? "border-mint-400/70 bg-mint-500/15 text-mint-200 shadow-[0_0_22px_rgba(52,211,153,0.25)]"
                          : "border-diamond/12 text-diamond/60 hover:border-diamond/30 hover:text-diamond"
                      }`}
                    >
                      <span className="h-2 w-2 rounded-full" style={{ background: l.dot }} />
                      {t(l.key)}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* bottom strip: cue + colombo time */}
          <div className="mt-auto flex items-end justify-between pt-10">
            <button onClick={() => scrollToId("transform")} className="group flex items-center gap-3 text-diamond/50 transition-colors hover:text-mint-300">
              <span className="relative block h-12 w-px overflow-hidden bg-diamond/15">
                <span className="absolute left-0 top-0 h-4 w-px animate-[cue_1.8s_ease-in-out_infinite] bg-mint-400" />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]">{t("hero.cue")}</span>
            </button>
            <div className="hidden items-center gap-2 rounded-full border border-diamond/10 px-4 py-2 text-[11px] font-bold tracking-wider text-diamond/55 md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-mint-400" />
              COLOMBO · {colomboTime} · GMT+5:30
            </div>
          </div>
        </div>
      </section>

      {/* services marquee */}
      <div className="marquee overflow-hidden border-y border-ink-950/25 bg-mint-500 py-3.5 text-ink-950">
        <div className="marquee-track flex w-max items-center gap-10 pr-10">
          {[...mqKeys, ...mqKeys].map((k, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-display text-sm font-semibold italic tracking-wide">{t(k)}</span>
              <svg viewBox="0 0 16 16" className="h-3 w-3 fill-ink-950/70" aria-hidden="true">
                <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16 6.2 9.8 0 8l6.2-1.8z" />
              </svg>
            </span>
          ))}
        </div>
      </div>

      <style>{`@keyframes cue { 0% { transform: translateY(-100%);} 60%,100% { transform: translateY(400%);} }`}</style>
    </>
  );
}
