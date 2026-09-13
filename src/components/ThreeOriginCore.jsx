import { useEffect, useRef } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RefreshCw, Sparkles } from "lucide-react";

export default function ThreeOriginCore() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let isVisible = true;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 280;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    let composer;
    try {
      composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.55,
        0.4,
        0.6,
      );
      composer.addPass(bloomPass);

      const outputPass = new OutputPass();
      composer.addPass(outputPass);
    } catch (e) {
      console.warn("Bloom initialization fallback:", e);
    }

    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    const ambLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambLight);

    const pLight1 = new THREE.PointLight(0xe11d48, 4.5, 15);
    pLight1.position.set(4, 3, 3);
    scene.add(pLight1);

    const pLight2 = new THREE.PointLight(0xf59e0b, 4.5, 15);
    pLight2.position.set(-4, -3, 3);
    scene.add(pLight2);

    const coreGeo = new THREE.DodecahedronGeometry(1.2, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x1f0a10,
      emissive: 0xbe123c,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    const wireGeo = new THREE.DodecahedronGeometry(1.24, 0);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    mainGroup.add(wireMesh);

    const synapseNodes = [];
    const synapseCount = 8;
    const synapseRadius = 2.0;

    for (let i = 0; i < synapseCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / synapseCount);
      const theta = Math.sqrt(synapseCount * Math.PI) * phi;

      const x = synapseRadius * Math.cos(theta) * Math.sin(phi);
      const y = synapseRadius * Math.sin(theta) * Math.sin(phi);
      const z = synapseRadius * Math.cos(phi);

      const sGeo = new THREE.OctahedronGeometry(0.14, 0);
      const sMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xf43f5e : 0xfbbf24,
        wireframe: true,
      });
      const sMesh = new THREE.Mesh(sGeo, sMat);
      sMesh.position.set(x, y, z);
      mainGroup.add(sMesh);
      synapseNodes.push(sMesh);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xe11d48 : 0xd97706,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
      });
      const lineMesh = new THREE.Line(lineGeo, lineMat);
      mainGroup.add(lineMesh);
    }

    for (let i = 0; i < synapseCount; i++) {
      const nextIdx = (i + 1) % synapseCount;
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        synapseNodes[i].position,
        synapseNodes[nextIdx].position,
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xe11d48,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
      });
      const lineMesh = new THREE.Line(lineGeo, lineMat);
      mainGroup.add(lineMesh);
    }

    const ringGeo = new THREE.TorusGeometry(2.35, 0.015, 16, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    mainGroup.add(ring);

    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };

    function onPointerDown(e) {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    }

    function onPointerMove(e) {
      if (isDragging) {
        const deltaX = e.clientX - prevMouse.x;
        const deltaY = e.clientY - prevMouse.y;
        mainGroup.rotation.y += deltaX * 0.008;
        mainGroup.rotation.x += deltaY * 0.008;
        prevMouse = { x: e.clientX, y: e.clientY };
      }
    }

    function onPointerUp() {
      isDragging = false;
    }

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    function onResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (composer) composer.setSize(w, h);
    }

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(container);

    const timer = new THREE.Timer();
    timer.connect(document);

    function animate(timestamp) {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      timer.update(timestamp);
      const time = timer.getElapsed();

      if (!isDragging) {
        mainGroup.rotation.y = time * 0.25;
        mainGroup.rotation.x = Math.sin(time * 0.4) * 0.12;
      }

      const s = 1 + Math.sin(time * 2) * 0.04;
      coreMesh.scale.set(s, s, s);
      wireMesh.scale.set(s, s, s);

      ring.rotation.z = -time * 0.35;

      synapseNodes.forEach((node) => {
        node.rotation.x += 0.02;
        node.rotation.y += 0.03;
      });

      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    }

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      timer.dispose();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      resizeObserver.disconnect();
      observer.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();

      synapseNodes.forEach((n) => {
        n.geometry.dispose();
        n.material.dispose();
      });

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      if (composer) composer.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative flex aspect-video sm:aspect-4/3 w-full max-w-85 items-center justify-center mx-auto">
      <div
        ref={containerRef}
        className="h-full w-full cursor-grab active:cursor-grabbing select-none"
        title="Drag in 3D to rotate neural core"
      />

      <div className="pointer-events-none absolute top-2 right-2 flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-[#16070a]/90 px-2.5 py-1 font-mono text-[10px] text-rose-200 backdrop-blur-md">
        <Sparkles className="size-3 text-rose-400" />
        <span>3D Neural Core</span>
      </div>

      <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full border border-rose-500/20 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] text-amber-200 backdrop-blur-sm">
        <RefreshCw className="size-2.5 text-amber-400" />
        <span>Drag Neural Core</span>
      </div>
    </div>
  );
}

