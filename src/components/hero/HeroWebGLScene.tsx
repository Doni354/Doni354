"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useIntro } from "@/components/shell/IntroProvider";

interface OrbitTileSpec {
  code: string;
  label: string;
  sub: string;
  accent: string;
  projectId?: string;
}

const TILE_SPECS: OrbitTileSpec[] = [
  { code: "01", label: "VELINKED", sub: "FIKSI '24 GOLD · CLICK", accent: "#f5b841", projectId: "velinked" },
  { code: "02", label: "VORCE", sub: "MULTI-TENANT API · CLICK", accent: "#00e5a0", projectId: "vorce" },
  { code: "03", label: "INFRIA", sub: "AI GATEWAY R&D · CLICK", accent: "#2d81ff", projectId: "infria" },
  { code: "04", label: "KASIR.ID", sub: "UKK DISTINCTION · CLICK", accent: "#f5b841", projectId: "kasir" },
  { code: "05", label: "NOURY", sub: "COMMERCE & POS · CLICK", accent: "#00e5a0", projectId: "noury" },
  { code: "06", label: "RFID IOT", sub: "ESP32 + CLOUD · CLICK", accent: "#ff5a7a", projectId: "rfid" },
  { code: "T1", label: "ESP32", sub: "EMBEDDED TELEMETRY", accent: "#00e5a0" },
  { code: "T2", label: "NEXT.JS", sub: "APP ROUTER · REACT", accent: "#2d81ff" },
  { code: "T3", label: "GOLANG", sub: "HIGH-SPEED REST API", accent: "#2d81ff" },
  { code: "T4", label: "FIREBASE", sub: "RTDB & FIRESTORE", accent: "#f5b841" },
  { code: "T5", label: "LARAVEL", sub: "FULL-STACK PHP", accent: "#ff5a7a" },
  { code: "T6", label: "K6 QA", sub: "LOAD BENCHMARK", accent: "#00e5a0" },
  { code: "T7", label: "POSTGRES", sub: "RELATIONAL DATA", accent: "#2d81ff" },
  { code: "T8", label: "WEBSOCK", sub: "LIVE BI-DIRECTIONAL", accent: "#00e5a0" },
  { code: "T9", label: "PIR HW", sub: "PERIMETER ALARM · CLICK", accent: "#ff5a7a", projectId: "piralarm" },
  { code: "10", label: "SMARTSCH", sub: "1,000+ PERMITS · CLICK", accent: "#00e5a0", projectId: "smartschool" },
  { code: "11", label: "CLASSLY", sub: "ZTE AI TUTOR · CLICK", accent: "#2d81ff", projectId: "classlyai" },
  { code: "12", label: "VERCEL", sub: "EDGE DEPLOYMENT", accent: "#f2f1ee" },
];

const SPIRAL_VERTEX_SHADER = /* glsl */ `
  attribute float aT;
  attribute float aArm;
  varying float vT;
  varying float vArm;
  varying vec2 vWorldXY;

  uniform vec4 uRipples[4];
  uniform float uTime;

  void main() {
    vT = aT;
    vArm = aArm;
    vec3 pos = position;
    vWorldXY = pos.xy;

    // Subtle 3D Z-swell when click shockwave ripples pass over spiral arms
    float zLift = 0.0;
    for (int i = 0; i < 4; i++) {
      vec4 rp = uRipples[i];
      if (rp.z > 0.0) {
        float age = uTime - rp.z;
        if (age > 0.0 && age < 1.8) {
          float radius = age * 780.0;
          float d = abs(length(pos.xy - rp.xy) - radius);
          float band = exp(-(d * d) / (95.0 * 95.0)) * (1.0 - age / 1.8);
          zLift += band * 24.0;
        }
      }
    }
    pos.z += zLift;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SPIRAL_FRAGMENT_SHADER = /* glsl */ `
  varying float vT;
  varying float vArm;
  varying vec2 vWorldXY;

  uniform float uTime;
  uniform float uOpacity;
  uniform vec4 uRipples[4];

  vec3 armColor(float arm) {
    float m = mod(arm, 3.0);
    if (m < 0.5) return vec3(0.0, 0.898, 0.627);   // #00e5a0 Electric Mint
    if (m < 1.5) return vec3(0.176, 0.506, 1.0);   // #2d81ff CAD Blue
    return vec3(0.961, 0.722, 0.255);              // #f5b841 FIKSI Gold
  }

  void main() {
    // Base hairline architectural guide
    vec3 baseCol = vec3(0.949, 0.945, 0.933);
    float baseAlpha = 0.11 * smoothstep(0.02, 0.14, vT) * (1.0 - smoothstep(0.88, 1.0, vT));

    // 3 luminous comet signal pulses per arm with golden-ratio dephasing
    float pulse = 0.0;
    for (int k = 0; k < 3; k++) {
      float head = fract(uTime * 0.16 + vArm * 0.618 + float(k) / 3.0);
      float dist = head - vT;
      if (dist < 0.0) dist += 1.0;
      float trail = exp(-dist * 11.5) * smoothstep(0.0, 0.014, dist);
      pulse = max(pulse, trail);
    }

    // Shockwave illumination boost
    float shock = 0.0;
    for (int i = 0; i < 4; i++) {
      vec4 rp = uRipples[i];
      if (rp.z > 0.0) {
        float age = uTime - rp.z;
        if (age > 0.0 && age < 1.8) {
          float radius = age * 780.0;
          float d = abs(length(vWorldXY - rp.xy) - radius);
          shock += exp(-(d * d) / (80.0 * 80.0)) * (1.0 - age / 1.8);
        }
      }
    }

    vec3 accent = armColor(vArm);
    vec3 finalCol = mix(baseCol, accent, clamp(pulse * 1.15 + shock * 0.9, 0.0, 1.0));
    float finalAlpha = (baseAlpha + pulse * 0.68 + shock * 0.55) * uOpacity;

    gl_FragColor = vec4(finalCol, clamp(finalAlpha, 0.0, 0.95));
  }
`;

const TILE_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform vec2 uPointerWorld;
  uniform vec2 uTileWorld;
  uniform float uHoverBoost;
  uniform float uTime;
  uniform vec4 uRipples[4];

  void main() {
    vUv = uv;
    vec3 pos = position;
    vec2 worldXY = uTileWorld + pos.xy;

    // Magnetic pointer 3D Z-warp bulge toward camera
    float pd = length(worldXY - uPointerWorld);
    float bulge = exp(-(pd * pd) / (230.0 * 230.0)) * 34.0;

    // Click shockwave 3D Z-ripple
    float rippleZ = 0.0;
    for (int i = 0; i < 4; i++) {
      vec4 rp = uRipples[i];
      if (rp.z > 0.0) {
        float age = uTime - rp.z;
        if (age > 0.0 && age < 1.8) {
          float radius = age * 780.0;
          float d = abs(length(worldXY - rp.xy) - radius);
          rippleZ += exp(-(d * d) / (90.0 * 90.0)) * (1.0 - age / 1.8) * 32.0;
        }
      }
    }

    pos.z += bulge + rippleZ + uHoverBoost * 28.0;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const TILE_FRAGMENT_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uAberration;
  uniform float uHoverBoost;

  void main() {
    vec2 offset = vec2(uAberration * (0.008 + uHoverBoost * 0.004), 0.0);
    float r = texture2D(uMap, vUv + offset).r;
    float g = texture2D(uMap, vUv).g;
    float b = texture2D(uMap, vUv - offset).b;
    float a = texture2D(uMap, vUv).a;
    vec3 col = vec3(r, g, b) + vec3(uHoverBoost * 0.08);
    gl_FragColor = vec4(col, a * uOpacity);
  }
`;

function createTileTexture(spec: OrbitTileSpec): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 148;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Deep graphite tile body (strict 0px geometry)
    ctx.fillStyle = "#0b0d10";
    ctx.fillRect(0, 0, 256, 148);

    // Subtle internal CAD grid lines
    ctx.strokeStyle = "rgba(242, 241, 238, 0.06)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 44);
    ctx.lineTo(256, 44);
    ctx.moveTo(54, 0);
    ctx.lineTo(54, 44);
    ctx.stroke();

    // Top 3px accent signal strip
    ctx.fillStyle = spec.accent;
    ctx.fillRect(0, 0, 256, 4);

    // Left index badge block
    ctx.fillStyle = spec.accent;
    ctx.fillRect(0, 4, 54, 40);
    ctx.fillStyle = "#080a0d";
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(spec.code, 27, 25);

    // Status corner dot
    ctx.fillStyle = spec.projectId ? "#00e5a0" : "rgba(242, 241, 238, 0.4)";
    ctx.fillRect(236, 19, 8, 8);

    // Main title
    ctx.fillStyle = "#f2f1ee";
    ctx.font = '800 26px "Archivo", sans-serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.fillText(spec.label, 18, 92);

    // Subtitle
    ctx.fillStyle = "rgba(242, 241, 238, 0.56)";
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText(spec.sub.slice(0, 24), 18, 122);

    // Crisp 1px outer architectural border
    ctx.strokeStyle = "rgba(242, 241, 238, 0.28)";
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 146);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface HeroWebGLSceneProps {
  onInspectProject?: (projectId: string) => void;
}

interface HoveredTooltip {
  spec: OrbitTileSpec;
  x: number;
  y: number;
}

export function HeroWebGLScene({ onInspectProject }: HeroWebGLSceneProps) {
  const { isAtLeast } = useIntro();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [tooltip, setTooltip] = useState<HoveredTooltip | null>(null);

  const phaseFlagsRef = useRef({ instruments: false, burst: false });
  phaseFlagsRef.current.instruments = isAtLeast("instruments");
  phaseFlagsRef.current.burst = isAtLeast("burst");

  const onInspectRef = useRef(onInspectProject);
  onInspectRef.current = onInspectProject;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 10, 3000);

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const updateCamera = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const fovRad = (camera.fov * Math.PI) / 180;
      // Align world units 1:1 with CSS pixels at z = 0
      camera.position.set(0, 0, height / (2 * Math.tan(fovRad / 2)));
      camera.updateProjectionMatrix();
    };
    updateCamera();

    // Shared shockwave uniforms (xy = world position, z = startTime, w = unused)
    const ripples = [
      new THREE.Vector4(0, 0, -10, 0),
      new THREE.Vector4(0, 0, -10, 0),
      new THREE.Vector4(0, 0, -10, 0),
      new THREE.Vector4(0, 0, -10, 0),
    ];
    let rippleCursor = 0;

    // 1. CAD Construction Circle + Radial Ticks
    const guidesGroup = new THREE.Group();
    scene.add(guidesGroup);

    const buildGuides = () => {
      while (guidesGroup.children.length > 0) {
        const child = guidesGroup.children.pop() as THREE.Object3D;
        if ((child as THREE.LineSegments).geometry) {
          (child as THREE.LineSegments).geometry.dispose();
        }
        if ((child as THREE.LineSegments).material) {
          ((child as THREE.LineSegments).material as THREE.Material).dispose();
        }
      }

      const rMax = Math.hypot(width * 0.5, height * 0.5) * 0.78;
      const circlePts: number[] = [];
      const segments = 96;
      for (let i = 0; i < segments; i += 2) {
        const a0 = (i / segments) * Math.PI * 2;
        const a1 = ((i + 1) / segments) * Math.PI * 2;
        const r = rMax * 0.56;
        circlePts.push(Math.cos(a0) * r, Math.sin(a0) * r, -10);
        circlePts.push(Math.cos(a1) * r, Math.sin(a1) * r, -10);
      }

      // Radial perpendicular tick marks along outer circle
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const inner = rMax * 0.74;
        const outer = rMax * 0.74 + (deg % 45 === 0 ? 16 : 7);
        circlePts.push(Math.cos(rad) * inner, Math.sin(rad) * inner, -10);
        circlePts.push(Math.cos(rad) * outer, Math.sin(rad) * outer, -10);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(circlePts, 3));
      const mat = new THREE.LineBasicMaterial({
        color: 0xf2f1ee,
        transparent: true,
        opacity: 0.14,
      });
      guidesGroup.add(new THREE.LineSegments(geo, mat));
    };
    buildGuides();

    // 2. 6 Archimedean Spiral Shader Ribbons with Luminous Comet Pulses
    const ARMS = 6;
    const TURNS = 1.02;
    const spiralUniforms = {
      uTime: { value: 0 },
      uOpacity: { value: prefersReduced ? 0.9 : 0 },
      uRipples: { value: ripples },
    };

    const spiralMaterial = new THREE.ShaderMaterial({
      vertexShader: SPIRAL_VERTEX_SHADER,
      fragmentShader: SPIRAL_FRAGMENT_SHADER,
      uniforms: spiralUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const spiralGroup = new THREE.Group();
    scene.add(spiralGroup);

    const buildSpirals = () => {
      while (spiralGroup.children.length > 0) {
        const child = spiralGroup.children.pop() as THREE.Line;
        child.geometry.dispose();
      }
      const rMax = Math.hypot(width * 0.5, height * 0.5) * 0.92;
      const steps = 110;
      for (let arm = 0; arm < ARMS; arm++) {
        const baseAngle = (arm / ARMS) * Math.PI * 2;
        const positions = new Float32Array((steps + 1) * 3);
        const tAttr = new Float32Array(steps + 1);
        const armAttr = new Float32Array(steps + 1);
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const r = 45 + t * rMax;
          const theta = baseAngle + t * TURNS * Math.PI * 2;
          positions[s * 3] = Math.cos(theta) * r;
          positions[s * 3 + 1] = Math.sin(theta) * r;
          positions[s * 3 + 2] = -6;
          tAttr[s] = t;
          armAttr[s] = arm;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geo.setAttribute("aT", new THREE.BufferAttribute(tAttr, 1));
        geo.setAttribute("aArm", new THREE.BufferAttribute(armAttr, 1));
        spiralGroup.add(new THREE.Line(geo, spiralMaterial));
      }
    };
    buildSpirals();

    // 3. 18 Interactive 3D Orbiting Telemetry / Build Tiles
    const tileGeo = new THREE.PlaneGeometry(118, 68, 8, 8);
    const tileMeshes: {
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      tex: THREE.CanvasTexture;
      spec: OrbitTileSpec;
      arm: number;
      baseOffset: number;
      currentScale: number;
      hoverBoost: number;
      tugX: number;
      tugY: number;
    }[] = [];

    const pointerWorld = new THREE.Vector2(9999, 9999);
    const pointerNDC = new THREE.Vector2(9, 9);
    const raycaster = new THREE.Raycaster();

    TILE_SPECS.forEach((spec, idx) => {
      const tex = createTileTexture(spec);
      const mat = new THREE.ShaderMaterial({
        vertexShader: TILE_VERTEX_SHADER,
        fragmentShader: TILE_FRAGMENT_SHADER,
        uniforms: {
          uMap: { value: tex },
          uOpacity: { value: prefersReduced ? 0.85 : 0 },
          uAberration: { value: 0.15 },
          uHoverBoost: { value: 0 },
          uPointerWorld: { value: pointerWorld },
          uTileWorld: { value: new THREE.Vector2(0, 0) },
          uTime: { value: 0 },
          uRipples: { value: ripples },
        },
        transparent: true,
        depthWrite: false,
      });

      const mesh = new THREE.Mesh(tileGeo, mat);
      mesh.userData = { index: idx };
      scene.add(mesh);

      tileMeshes.push({
        mesh,
        mat,
        tex,
        spec,
        arm: idx % ARMS,
        baseOffset: (Math.floor(idx / ARMS) + (idx % ARMS) * 0.27) / 3,
        currentScale: 1,
        hoverBoost: 0,
        tugX: 0,
        tugY: 0,
      });
    });

    // Interaction & Clock State
    let rafId = 0;
    let isVisible = true;
    let simTime = 0;
    let orbitPhase = 0;
    let burstSpeed = 1;
    let burstTriggered = false;
    let hoveredIdx = -1;
    let globalBrake = 1;
    let pointerFlare = 0;
    let lastTime = performance.now();

    const getOriginOffset = () => ({
      x: width >= 1024 ? width * 0.21 : 0,
      y: width >= 1024 ? 12 : 30,
    });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      if (lx < 0 || ly < 0 || lx > rect.width || ly > rect.height) {
        pointerWorld.set(9999, 9999);
        pointerNDC.set(9, 9);
        if (hoveredIdx !== -1) {
          hoveredIdx = -1;
          setTooltip(null);
        }
        return;
      }

      const wx = lx - rect.width * 0.5;
      const wy = -(ly - rect.height * 0.5);
      pointerWorld.set(wx, wy);
      pointerNDC.set((lx / rect.width) * 2 - 1, -(ly / rect.height) * 2 + 1);
      pointerFlare = Math.min(1, pointerFlare + 0.18);
    };

    const onPointerDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      if (lx < 0 || ly < 0 || lx > rect.width || ly > rect.height) return;

      // If clicking directly on a hovered project tile, open its Case Study!
      if (hoveredIdx >= 0) {
        const targetSpec = tileMeshes[hoveredIdx]?.spec;
        if (targetSpec?.projectId && onInspectRef.current) {
          onInspectRef.current(targetSpec.projectId);
          return;
        }
      }

      // Otherwise spawn a WebGL 3D shockwave ripple!
      const wx = lx - rect.width * 0.5;
      const wy = -(ly - rect.height * 0.5);
      ripples[rippleCursor].set(wx, wy, simTime, 1);
      rippleCursor = (rippleCursor + 1) % ripples.length;
    };

    const onResize = () => {
      updateCamera();
      buildGuides();
      buildSpirals();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "200px 0px", threshold: 0 }
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize, { passive: true });

    const animate = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible) {
        // Trigger ArtCraft 3x launch velocity burst once intro hits 'burst'
        if (phaseFlagsRef.current.burst && !burstTriggered && !prefersReduced) {
          burstTriggered = true;
          burstSpeed = 3.2;
        }
        burstSpeed += (1 - burstSpeed) * Math.min(1, dt * 1.6);

        // Smooth galaxy brake when target-locking a hovered tile
        const targetBrake = hoveredIdx >= 0 ? 0.16 : 1.0;
        globalBrake += (targetBrake - globalBrake) * Math.min(1, dt * 4.5);

        const stepDt = prefersReduced ? 0 : dt;
        simTime += stepDt;
        orbitPhase += stepDt * 0.014 * burstSpeed * globalBrake;
        pointerFlare = Math.max(0, pointerFlare - dt * 1.4);

        const origin = getOriginOffset();
        guidesGroup.position.set(origin.x, origin.y, 0);
        spiralGroup.position.set(origin.x, origin.y, 0);

        // Scroll-linked reversible orbital phase
        const scrollPhase = (window.scrollY || 0) * 0.00024;
        const globalSpin = -simTime * 0.055 - scrollPhase * 1.4;
        spiralGroup.rotation.z = globalSpin;
        guidesGroup.rotation.z = globalSpin * 0.25;

        const targetGuideOp = phaseFlagsRef.current.instruments || prefersReduced ? 1 : 0;
        spiralUniforms.uOpacity.value += (targetGuideOp - spiralUniforms.uOpacity.value) * Math.min(1, dt * 3.5);
        spiralUniforms.uTime.value = simTime;

        const rMax = Math.hypot(width * 0.5, height * 0.5) * 0.84;

        // Raycast against tiles on desktop
        let nextHover = -1;
        if (width >= 768 && pointerNDC.x <= 1 && pointerNDC.x >= -1 && pointerNDC.y <= 1 && pointerNDC.y >= -1) {
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(
            tileMeshes.map((t) => t.mesh),
            false
          );
          if (hits.length > 0) {
            const idx = hits[0].object.userData.index as number;
            if (tileMeshes[idx].mat.uniforms.uOpacity.value > 0.28) {
              nextHover = idx;
            }
          }
        }

        if (nextHover !== hoveredIdx) {
          hoveredIdx = nextHover;
          if (hoveredIdx < 0) {
            setTooltip(null);
          }
        }

        // Update 18 3D Orbiting Tiles
        const isDesktop = width >= 1024;
        for (let i = 0; i < tileMeshes.length; i++) {
          const item = tileMeshes[i];
          const isHovered = i === hoveredIdx;

          const journey = (item.baseOffset + orbitPhase + scrollPhase) % 1;
          const t = journey < 0 ? journey + 1 : journey;
          const r = 105 + t * rMax;
          const baseAngle = (item.arm / ARMS) * Math.PI * 2;
          const theta = baseAngle + t * TURNS * Math.PI * 2 + globalSpin;

          const wobble = Math.sin(simTime * 1.5 + i * 1.7) * (isHovered ? 2.5 : 7);
          const baseX = origin.x + Math.cos(theta) * r;
          const baseY = origin.y + Math.sin(theta) * r + wobble;

          // Magnetic pointer tug
          const dx = pointerWorld.x - baseX;
          const dy = pointerWorld.y - baseY;
          const dist = Math.hypot(dx, dy);
          const pullFactor = dist < 260 ? Math.exp(-(dist * dist) / (155 * 155)) * 16 : 0;
          const targetTugX = dist > 1 ? (dx / dist) * pullFactor : 0;
          const targetTugY = dist > 1 ? (dy / dist) * pullFactor : 0;
          item.tugX += (targetTugX - item.tugX) * Math.min(1, dt * 8);
          item.tugY += (targetTugY - item.tugY) * Math.min(1, dt * 8);

          const wx = baseX + item.tugX;
          const wy = baseY + item.tugY;

          // Keep-out pocket behind left-side hero typography on desktop so text stays 100% crisp
          let pocketAlpha = 1;
          if (isDesktop && wx < -width * 0.04 && wy > -height * 0.34 && wy < height * 0.36) {
            pocketAlpha = 0.16;
          } else if (!isDesktop) {
            pocketAlpha = 0.32;
          }

          const edgeAlpha =
            Math.min(1, t / 0.14) * (1 - Math.max(0, (t - 0.82) / 0.18));
          const introAlpha = phaseFlagsRef.current.burst || prefersReduced ? 1 : 0;
          const targetAlpha = (isHovered ? 1 : 0.84 * pocketAlpha * edgeAlpha) * introAlpha;

          item.hoverBoost += ((isHovered ? 1 : 0) - item.hoverBoost) * Math.min(1, dt * 10);
          const targetScale = (0.76 + 0.28 * Math.min(1, t / 0.35)) * (1 + item.hoverBoost * 0.22);
          item.currentScale += (targetScale - item.currentScale) * Math.min(1, dt * 10);

          item.mesh.position.set(wx, wy, isHovered ? 24 : 0);
          item.mesh.scale.set(item.currentScale, item.currentScale, 1);
          item.mesh.renderOrder = isHovered ? 20 : 2;

          item.mat.uniforms.uOpacity.value +=
            (targetAlpha - item.mat.uniforms.uOpacity.value) * Math.min(1, dt * 7);
          item.mat.uniforms.uHoverBoost.value = item.hoverBoost;
          item.mat.uniforms.uAberration.value = isHovered ? 0.05 : 0.12 + pointerFlare * 0.9;
          item.mat.uniforms.uTileWorld.value.set(wx, wy);
          item.mat.uniforms.uTime.value = simTime;

          if (isHovered) {
            const screenX = wx + width * 0.5;
            const screenY = -wy + height * 0.5 + 46;
            setTooltip({ spec: item.spec, x: screenX, y: screenY });
          }
        }

        renderer.render(scene, camera);
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);

      tileGeo.dispose();
      spiralMaterial.dispose();
      for (const item of tileMeshes) {
        item.tex.dispose();
        item.mat.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-cursor={tooltip?.spec.projectId ? "inspect" : "hero"}
      className="absolute inset-0 z-[1] w-full h-full"
    >
      {/* Target-Lock Inverted HUD Tooltip on Orbiting Node Hover */}
      {tooltip && (
        <div
          className="pointer-events-none absolute z-30 -translate-x-1/2 px-2.5 py-1 bg-[#f2f1ee] text-[#080a0d] border border-[#00e5a0] font-mono text-[10px] font-bold tracking-[0.12em] uppercase whitespace-nowrap"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <span className="text-[#00996a] mr-1.5">{tooltip.spec.code}</span>
          <span>{tooltip.spec.label}</span>
          <span className="mx-1.5 opacity-40">//</span>
          <span className="opacity-80">{tooltip.spec.sub}</span>
        </div>
      )}
    </div>
  );
}

