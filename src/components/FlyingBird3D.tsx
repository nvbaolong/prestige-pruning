"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function damp(a: number, b: number, lambda: number, dt: number) {
  return lerp(a, b, 1 - Math.exp(-lambda * dt));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Repaints Parrot.glb vertex colors into an Australian Rainbow Lorikeet:
 * - Bright orange beak
 * - Deep cobalt blue head
 * - Lime-yellow nape collar
 * - Fiery red-orange to golden chest
 * - Deep indigo belly
 * - Lush lorikeet emerald green back & wings (darker tips)
 * - Olive-green tail with chartreuse underside
 */
function applyRainbowLorikeetPlumage(root: THREE.Object3D) {
  const cBeak = new THREE.Color("#f58a1f");
  const cHeadBlue = new THREE.Color("#1f44ad");
  const cHeadCrown = new THREE.Color("#3360cf");
  const cNapeYellow = new THREE.Color("#bddb2a");
  const cChestRed = new THREE.Color("#e84612");
  const cChestGold = new THREE.Color("#f79f16");
  const cBellyIndigo = new THREE.Color("#13256b");
  const cWingGreen = new THREE.Color("#3a8f22");
  const cWingTip = new THREE.Color("#1e5216");
  const cTailOlive = new THREE.Color("#4e7a24");
  const cTailUnder = new THREE.Color("#93a629");
  const tmp = new THREE.Color();

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const geom = obj.geometry as THREE.BufferGeometry;
    const pos = geom.getAttribute("position");
    if (!pos) return;

    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ax = Math.abs(x);

      if (z > 18.2 && ax < 4.8) {
        tmp.copy(cBeak);
      } else if (z > 8.0 && ax < 9.2 && y > -2.5) {
        const crownT = smoothstep(8, 17, y);
        tmp.copy(cHeadBlue).lerp(cHeadCrown, crownT * 0.45);
      } else if (z > 1.0 && z <= 9.5 && y > 1.5 && ax < 9.5) {
        const napeT = smoothstep(1.0, 5.5, z) * (1 - smoothstep(7.0, 9.5, z));
        tmp.copy(cWingGreen).lerp(cNapeYellow, clamp(napeT * 1.4, 0, 1));
      } else if (ax >= 8.5) {
        const tipT = smoothstep(20, 38, ax);
        tmp.copy(cWingGreen).lerp(cWingTip, tipT * 0.72);
        if (y < -1 && z > -6 && ax < 14) {
          tmp.lerp(cChestGold, 0.35);
        }
      } else if (z >= -7.5 && z <= 12.5 && y <= 2.2) {
        const goldT = clamp(
          smoothstep(3.5, 9.0, ax) * 0.6 + smoothstep(-2, 2.2, y) * 0.4,
          0,
          1
        );
        tmp.copy(cChestRed).lerp(cChestGold, goldT);
      } else if (z >= -28.0 && z < -7.5 && y < 0.5) {
        const edgeGreen = smoothstep(5.5, 9.0, ax);
        tmp.copy(cBellyIndigo).lerp(cWingGreen, edgeGreen);
      } else if (z < -28.0) {
        const underT = 1 - smoothstep(-6, 4, y);
        tmp.copy(cTailOlive).lerp(cTailUnder, underT * 0.65);
      } else {
        tmp.copy(cWingGreen);
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const applyMat = (m: THREE.Material) => {
      if (m instanceof THREE.MeshStandardMaterial) {
        m.vertexColors = true;
        m.color.set("#ffffff");
        m.roughness = 0.72;
        m.metalness = 0.04;
        m.needsUpdate = true;
      }
    };

    if (Array.isArray(obj.material)) {
      obj.material.forEach(applyMat);
    } else if (obj.material) {
      applyMat(obj.material);
    }
  });
}

// Alternating section waypoints: Hero -> Right, What do you need -> Left, and alternating down
const SECTION_WAYPOINTS: { selector: string; side: "left" | "right" }[] = [
  { selector: '[data-name="Hero"]', side: "right" },
  { selector: "#services", side: "left" },
  { selector: "#our-approach", side: "right" },
  { selector: '[data-name="We do not lop"]', side: "left" },
  { selector: "#habitat", side: "right" },
  { selector: "#projects", side: "left" },
  { selector: "#live", side: "right" },
  { selector: "#reviews", side: "left" },
  { selector: "#who-we-help", side: "right" },
  { selector: "#where-we-work", side: "left" },
  { selector: "#faq", side: "right" },
  { selector: "#news", side: "left" },
  { selector: "#quote-form", side: "left" },
];

export default function FlyingBird3D() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const host = canvasHostRef.current;
    if (!wrapper || !host) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const getCanvasSize = () => (window.innerWidth < 640 ? 150 : 210);
    let canvasSize = getCanvasSize();
    wrapper.style.width = `${canvasSize}px`;
    wrapper.style.height = `${canvasSize}px`;

    // Three.js scene
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.35, 5.1);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvasSize, canvasSize);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xfffef8, 0x3b6144, 1.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff8e7, 1.9);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd9f0ff, 0.65);
    fillLight.position.set(-4, 2, 4);
    scene.add(fillLight);

    const pivot = new THREE.Group();
    scene.add(pivot);

    let mixer: THREE.AnimationMixer | null = null;
    let flapAction: THREE.AnimationAction | null = null;
    let modelLoaded = false;
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      "/models/bird.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        applyRainbowLorikeetPlumage(model);

        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.35 / maxDim;
        model.scale.setScalar(scale);
        model.position.sub(center.multiplyScalar(scale));

        pivot.add(model);

        if (gltf.animations && gltf.animations.length > 0) {
          mixer = new THREE.AnimationMixer(model);
          flapAction = mixer.clipAction(gltf.animations[0]);
          flapAction.play();
          flapAction.timeScale = prefersReduced ? 0.2 : 0.78;
        }

        modelLoaded = true;
        wrapper.style.opacity = "1";
      },
      undefined,
      (err) => {
        console.warn("Could not load 3D bird model:", err);
      }
    );

    type MeasuredPoint = { docY: number; side: "left" | "right" };
    let measuredPoints: MeasuredPoint[] = [];

    const measureSections = () => {
      const pts: MeasuredPoint[] = [];
      for (const wp of SECTION_WAYPOINTS) {
        const el = document.querySelector<HTMLElement>(wp.selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const docTop = rect.top + window.scrollY;
        const docY =
          wp.selector === '[data-name="Hero"]'
            ? docTop + rect.height * 0.35
            : docTop + rect.height * 0.42;
        pts.push({ docY, side: wp.side });
      }
      measuredPoints = pts;
    };

    measureSections();

    // Two-stage damped pursuit for ultra-smooth, slow, gliding flight across 60Hz/120Hz screens
    let smoothScrollY = window.scrollY;
    let guideX = window.innerWidth * 0.76;
    let guideY = Math.min(window.innerHeight * 0.32, 270);
    let curX = guideX;
    let curY = guideY;

    let rotY = -0.65;
    let rotZ = 0;
    let rotX = 0.06;
    let facingDir = -1;
    let currentTimeScale = 0.78;

    const clock = new THREE.Clock();
    let elapsed = 0;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - vh);

      // Smooth the scroll value itself so rapid mouse-wheel ticks glide softly
      smoothScrollY = damp(smoothScrollY, window.scrollY, 3.6, dt);
      const progress = clamp(smoothScrollY / maxScroll, 0, 1);

      const leftX = vw < 640 ? vw * 0.17 : vw * 0.12;
      const rightX = vw < 640 ? vw * 0.82 : vw * 0.85;
      const heroRightX = vw < 768 ? vw * 0.78 : vw * 0.76;

      // Check how close the Footer perch is so the glide from Quote Form -> Footer is completely seamless
      const perchEl = document.getElementById("bird-perch");
      const perchRect = perchEl ? perchEl.getBoundingClientRect() : null;
      const perchX = perchRect
        ? perchRect.left + perchRect.width / 2
        : rightX;
      const perchY = perchRect
        ? perchRect.top + perchRect.height / 2 - 6
        : vh * 0.72;

      // Smooth 0 -> 1 blend as the footer perch enters the viewport (starts gently early)
      const landingBlend =
        perchRect !== null && progress > 0.82
          ? smoothstep(vh + 120, vh - 90, perchRect.top)
          : 0;

      let flightX = heroRightX;
      let flightY = Math.min(vh * 0.32, 270);

      if (smoothScrollY < 90) {
        // Gentle slow hover on the right side of the Hero
        flightX =
          heroRightX + (prefersReduced ? 0 : Math.cos(elapsed * 0.75) * 14);
        flightY =
          Math.min(vh * 0.32, 270) +
          (prefersReduced ? 0 : Math.sin(elapsed * 1.45) * 9);
      } else if (measuredPoints.length >= 2) {
        const probeY = smoothScrollY + vh * 0.45;
        let segIdx = 0;
        for (let i = 0; i < measuredPoints.length - 1; i++) {
          if (probeY >= measuredPoints[i].docY) {
            segIdx = i;
          }
        }
        const a = measuredPoints[segIdx];
        const b =
          measuredPoints[Math.min(segIdx + 1, measuredPoints.length - 1)];
        const t = a.docY === b.docY ? 0 : smoothstep(a.docY, b.docY, probeY);

        const ax =
          segIdx === 0 ? heroRightX : a.side === "right" ? rightX : leftX;
        const bx = b.side === "right" ? rightX : leftX;

        flightX = lerp(ax, bx, t);
        flightY =
          vh * (0.34 + Math.sin(t * Math.PI) * 0.07 + progress * 0.16) +
          (prefersReduced ? 0 : Math.sin(elapsed * 1.7) * 8);
      }

      // Smoothly blend the normal flight path into the Footer perch target
      const targetX = lerp(flightX, perchX, landingBlend);
      const targetY = lerp(flightY, perchY, landingBlend);

      const distToPerch = Math.hypot(perchX - curX, perchY - curY);
      const isPerched = landingBlend > 0.96 && distToPerch < 12;

      const prevX = curX;
      const prevY = curY;

      if (isPerched) {
        // Once gently settled, stay locked smoothly to the footer corner
        guideX = damp(guideX, targetX, 8, dt);
        guideY = damp(guideY, targetY, 8, dt);
        curX = damp(curX, targetX, 10, dt);
        curY = damp(curY, targetY, 10, dt);
      } else {
        // Slow, unhurried two-stage gliding (even gentler during final descent to footer)
        const guideLambda = lerp(2.6, 1.9, landingBlend);
        const curLambda = lerp(3.0, 2.2, landingBlend);
        guideX = damp(guideX, targetX, guideLambda, dt);
        guideY = damp(guideY, targetY, guideLambda, dt);
        curX = damp(curX, guideX, curLambda, dt);
        curY = damp(curY, guideY, curLambda, dt);
      }

      const vx = (curX - prevX) / Math.max(dt, 0.001); // px/sec
      const vy = (curY - prevY) / Math.max(dt, 0.001);
      const speed = Math.hypot(vx, vy);

      if (Math.abs(vx) > 22) {
        facingDir = vx > 0 ? 1 : -1;
      } else if (smoothScrollY < 90) {
        facingDir = -1;
      }

      let targetRotY: number;
      let targetRotZ: number;
      let targetRotX: number;

      if (isPerched) {
        // Standing upright and calm below the footer divider line
        targetRotY =
          -0.45 + (prefersReduced ? 0 : Math.sin(elapsed * 0.6) * 0.08);
        targetRotZ = 0;
        targetRotX = -0.34;
      } else {
        targetRotY = facingDir > 0 ? Math.PI * 0.38 : -Math.PI * 0.38;
        targetRotZ = clamp(-vx * 0.00075, -0.26, 0.26);
        targetRotX = clamp(vy * 0.0005 + 0.06, -0.18, 0.24);
      }

      rotY = damp(rotY, targetRotY, 3.4, dt);
      rotZ = damp(rotZ, targetRotZ, 3.8, dt);
      rotX = damp(rotX, targetRotX, 3.8, dt);

      pivot.rotation.set(rotX, rotY, rotZ);
      pivot.position.y = isPerched
        ? 0
        : prefersReduced
          ? 0
          : Math.sin(elapsed * 3.0) * 0.045;

      // Gentle, unhurried wingbeats while flying; gradually slow down as approaching perch
      if (flapAction) {
        const approachFactor =
          landingBlend > 0.5 ? smoothstep(10, 95, distToPerch) : 1;
        const baseFlap = prefersReduced
          ? 0.2
          : clamp(0.72 + speed * 0.0007, 0.72, 1.12);
        const targetTimeScale = isPerched ? 0 : baseFlap * approachFactor;
        currentTimeScale = damp(currentTimeScale, targetTimeScale, 3.2, dt);
        flapAction.timeScale = currentTimeScale < 0.02 ? 0 : currentTimeScale;
      }

      if (mixer) {
        mixer.update(dt);
      }

      wrapper.style.transform = `translate3d(${curX - canvasSize / 2}px, ${
        curY - canvasSize / 2
      }px, 0)`;

      if (modelLoaded) {
        renderer.render(scene, camera);
      }
    };

    rafId = requestAnimationFrame(animate);

    const handleResize = () => {
      canvasSize = getCanvasSize();
      wrapper.style.width = `${canvasSize}px`;
      wrapper.style.height = `${canvasSize}px`;
      renderer.setSize(canvasSize, canvasSize);
      measureSections();
    };
    window.addEventListener("resize", handleResize);

    const settleTimer = window.setTimeout(measureSections, 700);

    return () => {
      disposed = true;
      window.clearTimeout(settleTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      if (mixer) mixer.stopAllAction();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 opacity-0 transition-opacity duration-500 will-change-transform"
    >
      <div ref={canvasHostRef} className="h-full w-full" />
    </div>
  );
}
