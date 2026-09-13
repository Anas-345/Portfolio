import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { Orbit, Sparkles, RefreshCw } from "lucide-react";
import { techCategories } from "../data/techCategories";

const ALL_TECHS = techCategories.flatMap((cat) =>
  cat.skills.map((s) => ({
    ...s,
    categoryId: cat.id,
    categoryLabel: cat.label,
  })),
);

const CATEGORY_COLORS = {
  frontend: { hex: 0xe11d48, css: "#e11d48", glow: "rgba(225, 29, 72, 0.45)" },
  backend: { hex: 0xd97706, css: "#d97706", glow: "rgba(217, 119, 6, 0.45)" },
  databases: { hex: 0xbe123c, css: "#be123c", glow: "rgba(190, 18, 60, 0.45)" },
  devops: { hex: 0xf59e0b, css: "#f59e0b", glow: "rgba(245, 158, 11, 0.45)" },
  core: { hex: 0xfb7185, css: "#fb7185", glow: "rgba(251, 113, 133, 0.45)" },
};

export default function ThreeTechSphere({
  selectedCategory = "all",
  onSelectTech,
  selectedTech,
}) {
  const containerRef = useRef(null);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [isRotating, setIsRotating] = useState(true);
  const isRotatingRef = useRef(true);
  isRotatingRef.current = isRotating;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let isVisible = true;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 700;
    const height = container.clientHeight || 450;

    function getResponsiveZ() {
      const w = window.innerWidth;
      if (w < 440) return 10.2;
      if (w < 640) return 9.0;
      if (w < 1024) return 8.0;
      return 7.2;
    }

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = getResponsiveZ();

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    let composer;
    try {
      composer = new EffectComposer(renderer);
      const renderPass = new RenderPass(scene, camera);
      composer.addPass(renderPass);

      const bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.5,
        0.4,
        0.65,
      );
      composer.addPass(bloomPass);

      const outputPass = new OutputPass();
      composer.addPass(outputPass);
    } catch (e) {
      console.warn("Bloom initialization fallback:", e);
    }

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const sphereGroup = new THREE.Group();
    rootGroup.add(sphereGroup);

    const ambLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambLight);

    const pLight1 = new THREE.PointLight(0xe11d48, 4.5, 10);
    pLight1.position.set(5, 5, 5);
    scene.add(pLight1);

    const pLight2 = new THREE.PointLight(0xf59e0b, 4.5, 10);
    pLight2.position.set(-5, -5, 5);
    scene.add(pLight2);

    const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x240b12,
      emissive: 0xbe123c,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.9,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sphereGroup.add(coreMesh);

    const coreWireGeo = new THREE.IcosahedronGeometry(1.25, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const coreWireMesh = new THREE.Mesh(coreWireGeo, coreWireMat);
    sphereGroup.add(coreWireMesh);

    const ringGeo1 = new THREE.TorusGeometry(3.2, 0.015, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0xe11d48,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    sphereGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.5, 0.012, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = Math.PI / 6;
    sphereGroup.add(ring2);

    function createTextSprite(text, colorHex, isHighlighted = false) {
      const canvas = document.createElement("canvas");
      canvas.width = 320;
      canvas.height = 80;
      const ctx = canvas.getContext("2d");

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = isHighlighted
        ? "rgba(42, 14, 22, 0.95)"
        : "rgba(25, 8, 14, 0.92)";
      ctx.strokeStyle = isHighlighted ? "#fb7185" : colorHex;
      ctx.lineWidth = isHighlighted ? 3 : 2;

      const r = 20;
      ctx.beginPath();
      ctx.roundRect(10, 10, 300, 60, r);
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      
      ctx.shadowColor = "rgba(0, 0, 0, 0.85)";
      ctx.shadowBlur = 4;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 1;

      ctx.fillText(text, 160, 40);

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: isHighlighted ? 1.0 : 0.92,
        depthTest: false,
        toneMapped: true,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(1.5, 0.375, 1);
      return sprite;
    }

    const nodeCount = ALL_TECHS.length;
    const radius = 3.2;
    const nodes = [];
    const interactiveMeshes = [];

    for (let i = 0; i < nodeCount; i++) {
      const tech = ALL_TECHS[i];
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      const catColor =
        CATEGORY_COLORS[tech.categoryId] || CATEGORY_COLORS.frontend;

      const nodeGeo = new THREE.OctahedronGeometry(0.18, 0);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: catColor.hex,
        emissive: catColor.hex,
        emissiveIntensity: 0.75,
        roughness: 0.3,
        metalness: 0.7,
      });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      nodeMesh.userData = { tech, index: i };
      sphereGroup.add(nodeMesh);
      interactiveMeshes.push(nodeMesh);

      const sprite = createTextSprite(tech.name, catColor.css, false);
      sprite.position.set(x, y + 0.32, z);
      sphereGroup.add(sprite);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: catColor.hex,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
      });
      const lineMesh = new THREE.Line(lineGeo, lineMat);
      sphereGroup.add(lineMesh);

      nodes.push({
        tech,
        nodeMesh,
        sprite,
        lineMesh,
        catColor,
        basePos: new THREE.Vector3(x, y, z),
      });
    }

    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let rotSpeed = { x: 0.0015, y: 0.003 };

    function onPointerDown(e) {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    }

    function onPointerMove(e) {
      const rect = container.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const deltaX = e.clientX - prevMouse.x;
        const deltaY = e.clientY - prevMouse.y;
        sphereGroup.rotation.y += deltaX * 0.006;
        sphereGroup.rotation.x += deltaY * 0.006;
        prevMouse = { x: e.clientX, y: e.clientY };
      }
    }

    function onPointerUp() {
      isDragging = false;
    }

    function onClick(e) {
      const rect = container.getBoundingClientRect();
      const clickMouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -(((e.clientY - rect.top) / rect.height) * 2 - 1),
      );

      raycaster.setFromCamera(clickMouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      if (intersects.length > 0) {
        const selected = intersects[0].object.userData.tech;
        if (onSelectTech) onSelectTech(selected);
      }
    }

    const dom = renderer.domElement;
    dom.style.touchAction = "pan-y";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("click", onClick);

    function onResize() {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.position.z = getResponsiveZ();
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

      if (!isDragging && isRotatingRef.current) {
        sphereGroup.rotation.y += rotSpeed.y;
        sphereGroup.rotation.x = Math.sin(time * 0.4) * 0.15;
      }

      const coreScale = 1 + Math.sin(time * 2.5) * 0.04;
      coreMesh.scale.set(coreScale, coreScale, coreScale);
      coreWireMesh.rotation.y = time * 0.2;
      coreWireMesh.rotation.x = time * 0.15;

      ring1.rotation.z = time * 0.3;
      ring2.rotation.z = -time * 0.25;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(interactiveMeshes);

      let currentHover = null;
      if (intersects.length > 0) {
        currentHover = intersects[0].object.userData.tech;
      }
      setHoveredNode(currentHover);

      nodes.forEach((item) => {
        const isCatMatch =
          selectedCategory === "all" ||
          item.tech.categoryId === selectedCategory;
        const isHovered = currentHover && currentHover.name === item.tech.name;
        const isSelected = selectedTech && selectedTech.name === item.tech.name;

        if (!isCatMatch) {
          item.nodeMesh.scale.set(0.6, 0.6, 0.6);
          item.nodeMesh.material.opacity = 0.2;
          item.nodeMesh.material.transparent = true;
          item.sprite.material.opacity = 0.15;
          item.lineMesh.material.opacity = 0.05;
        } else if (isHovered || isSelected) {
          item.nodeMesh.scale.set(1.6, 1.6, 1.6);
          item.nodeMesh.material.opacity = 1.0;
          item.sprite.material.opacity = 1.0;
          item.lineMesh.material.opacity = 0.85;
          item.lineMesh.material.color.setHex(0xfb7185);
        } else {
          item.nodeMesh.scale.set(1.0, 1.0, 1.0);
          item.nodeMesh.material.opacity = 0.9;
          item.sprite.material.opacity = 0.75;
          item.lineMesh.material.opacity = 0.25;
          item.lineMesh.material.color.setHex(item.catColor.hex);
        }

        item.nodeMesh.rotation.x += 0.02;
        item.nodeMesh.rotation.y += 0.03;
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
      dom.removeEventListener("click", onClick);
      resizeObserver.disconnect();
      observer.disconnect();

      coreGeo.dispose();
      coreMat.dispose();
      coreWireGeo.dispose();
      coreWireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();

      nodes.forEach((n) => {
        n.nodeMesh.geometry.dispose();
        n.nodeMesh.material.dispose();
        n.sprite.material.map.dispose();
        n.sprite.material.dispose();
        n.lineMesh.geometry.dispose();
        n.lineMesh.material.dispose();
      });

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      if (composer) composer.dispose();
      renderer.dispose();
    };
  }, [selectedCategory, selectedTech]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-rose-500/30 bg-[#160a0f]/90 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_45px_rgba(225,29,72,0.25)] backdrop-blur-2xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 bg-[#200d14]/80 px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-md">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex size-8 sm:size-9 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300 border border-rose-400/40 shadow-[0_0_15px_rgba(225,29,72,0.35)]">
            <Orbit
              className="size-4 sm:size-5 animate-spin text-rose-400"
              style={{ animationDuration: "12s" }}
            />
          </div>
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-1.5 sm:gap-2">
              3D Tech Matrix
              <span className="hidden sm:inline-block rounded-full bg-rose-500/15 border border-rose-400/30 px-2 py-0.5 font-mono text-[10px] text-rose-200">
                Bloom Shader FX
              </span>
            </h3>
            <p className="text-[11px] sm:text-xs text-rose-200/70">
              Drag to spin in 3D • Tap any node to inspect telemetry
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRotating((prev) => !prev)}
            className={`flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold transition-all ${
              isRotating
                ? "border border-rose-400/50 bg-rose-500/20 text-rose-200 shadow-[0_0_12px_rgba(225,29,72,0.3)]"
                : "border border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            <Sparkles className="size-3 text-rose-400" />
            <span>{isRotating ? "Auto Orbit ON" : "Orbit Paused"}</span>
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative h-72 sm:h-95 md:h-115 w-full cursor-grab active:cursor-grabbing select-none"
        title="Drag in 3D to explore the technology cosmos"
      >
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.18)_0%,transparent_70%)]" />

        {hoveredNode && (
          <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full border border-rose-400/50 bg-[#1c080e]/95 px-4 py-1.5 text-xs font-semibold text-rose-200 shadow-xl backdrop-blur-md transition-all">
            <span className="size-2 rounded-full bg-rose-500 animate-ping" />
            <span>{hoveredNode.name}</span>
            <span className="text-rose-300/50">•</span>
            <span className="text-amber-200 font-mono text-[11px]">
              {hoveredNode.level}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full border border-rose-500/20 bg-black/60 px-3 py-1 text-[11px] font-mono text-rose-200/80 backdrop-blur-sm">
          <RefreshCw className="size-3 text-amber-400" />
          <span>Click & Drag 3D Sphere</span>
        </div>
      </div>
    </div>
  );
}

