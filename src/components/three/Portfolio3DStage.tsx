import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, MoveHorizontal, Play } from 'lucide-react';
import type { VideoProject } from '../../data/portfolio';

interface Portfolio3DStageProps {
  projects: VideoProject[];
  onSelectVideo: (project: VideoProject) => void;
}

function getCardDimensions(aspect: VideoProject['aspect']) {
  if (aspect === '16:9') return { w: 3.45, h: 1.94 };
  if (aspect === '4:5') return { w: 2.05, h: 2.56 };
  return { w: 1.76, h: 3.12 };
}

function createEditorialPosterTexture(project: VideoProject): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createRadialGradient(640, 320, 40, 640, 360, 700);
    grad.addColorStop(0, '#2c221b');
    grad.addColorStop(0.55, '#191a22');
    grad.addColorStop(1, '#101117');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 720);

    ctx.strokeStyle = 'rgba(232, 76, 43, 0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(640, 360, 215, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(245, 194, 107, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(38, 38, 1204, 644);

    ctx.fillStyle = '#F5B041';
    ctx.font = '500 26px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('EVENT RECAP · 16:9 MASTER', 640, 260);

    ctx.fillStyle = '#FAF8F4';
    ctx.font = '700 86px "Be Vietnam Pro", sans-serif';
    ctx.fillText(project.client.toUpperCase(), 640, 372);

    ctx.fillStyle = '#D6D0C5';
    ctx.font = 'italic 600 44px "Cormorant Garamond", serif';
    ctx.fillText('Cuộc Thi Văn Hóa · Highlight Film', 640, 444);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export const Portfolio3DStage: React.FC<Portfolio3DStageProps> = ({
  projects,
  onSelectVideo,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  const targetAngleRef = useRef(0);
  const onSelectRef = useRef(onSelectVideo);
  onSelectRef.current = onSelectVideo;

  const safeProjects = useMemo(() => projects, [projects]);

  useEffect(() => {
    setActiveIndex(0);
    targetAngleRef.current = 0;
  }, [safeProjects]);

  const stepRotation = (delta: number) => {
    if (safeProjects.length === 0) return;
    const step = (Math.PI * 2) / safeProjects.length;
    targetAngleRef.current += delta * step;
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || safeProjects.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf2efe8, 0.042);

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60);
    camera.position.set(0, 0.35, 9.8);

    const hemi = new THREE.HemisphereLight(0xffffff, 0xe5e0d5, 1.35);
    scene.add(hemi);

    const warmLight = new THREE.PointLight(0xe84c2b, 14, 24, 1.4);
    warmLight.position.set(4, 4, 6);
    scene.add(warmLight);

    const coolLight = new THREE.PointLight(0x2563eb, 12, 22, 1.4);
    coolLight.position.set(-4, -2, 5);
    scene.add(coolLight);

    const disposables: Array<{ dispose: () => void }> = [];

    // Gallery floor architectural orbital rings
    const stageRingGeo = new THREE.RingGeometry(4.4, 5.7, 96);
    const stageRingMat = new THREE.MeshBasicMaterial({
      color: 0xe84c2b,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
    });
    const stageRing = new THREE.Mesh(stageRingGeo, stageRingMat);
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.y = -2.1;
    scene.add(stageRing);
    disposables.push(stageRingGeo, stageRingMat);

    const innerRingGeo = new THREE.RingGeometry(2.5, 2.54, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0x121318,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = -2.09;
    scene.add(innerRing);
    disposables.push(innerRingGeo, innerRingMat);

    const carousel = new THREE.Group();
    scene.add(carousel);

    const count = safeProjects.length;
    const radius = Math.max(4.1, count * 0.68);
    const textureLoader = new THREE.TextureLoader();

    interface CardEntry {
      index: number;
      project: VideoProject;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      frameMat: THREE.MeshStandardMaterial;
      baseAngle: number;
    }

    const cards: CardEntry[] = [];

    safeProjects.forEach((project, index) => {
      const { w, h } = getCardDimensions(project.aspect);
      const baseAngle = (index / count) * Math.PI * 2;

      const cardGroup = new THREE.Group();
      cardGroup.position.set(
        Math.sin(baseAngle) * radius,
        0,
        Math.cos(baseAngle) * radius,
      );
      cardGroup.lookAt(0, 0, 0);
      cardGroup.rotateY(Math.PI);

      // Porcelain-white & subtle vermilion highlight frame bezel
      const frameGeo = new THREE.BoxGeometry(w + 0.18, h + 0.18, 0.08);
      const frameMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.18,
        roughness: 0.28,
        emissive: new THREE.Color('#E84C2B'),
        emissiveIntensity: 0.02,
      });
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.z = -0.05;
      cardGroup.add(frameMesh);
      disposables.push(frameGeo, frameMat);

      const planeGeo = new THREE.PlaneGeometry(w, h);
      let mapTexture: THREE.Texture;
      if (project.hasDarkThumb) {
        mapTexture = createEditorialPosterTexture(project);
      } else {
        mapTexture = textureLoader.load(project.localThumb);
        mapTexture.colorSpace = THREE.SRGBColorSpace;
      }
      disposables.push(planeGeo, mapTexture);

      const planeMat = new THREE.MeshBasicMaterial({
        map: mapTexture,
        color: 0xffffff,
      });
      const planeMesh = new THREE.Mesh(planeGeo, planeMat);
      planeMesh.position.z = 0.01;
      planeMesh.userData = { index };
      cardGroup.add(planeMesh);
      disposables.push(planeMat);

      carousel.add(cardGroup);
      cards.push({
        index,
        project,
        group: cardGroup,
        hitMesh: planeMesh,
        frameMat,
        baseAngle,
      });
    });

    // Subtle floating studio dust
    const dustCount = 70;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 18;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xe84c2b,
      size: 0.045,
      transparent: true,
      opacity: 0.35,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);
    disposables.push(dustGeo, dustMat);

    const updateSize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      const distBoost = width < 640 ? 2.8 : 0.8;
      camera.position.z = radius + 4.4 + distBoost;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let dragDistance = 0;
    let lastX = 0;
    let hoveredIndex: number | null = null;
    let currentAngle = 0;
    let lastReportedIndex = 0;

    const getHitIndex = (clientX: number, clientY: number): number | null => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(
        cards.map((c) => c.hitMesh),
        false,
      );
      if (hits.length > 0) {
        const idx = hits[0].object.userData.index;
        return typeof idx === 'number' ? idx : null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragDistance = 0;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        dragDistance += Math.abs(dx);
        lastX = e.clientX;
        targetAngleRef.current += dx * 0.0065;
      } else {
        hoveredIndex = getHitIndex(e.clientX, e.clientY);
        canvas.style.cursor = hoveredIndex !== null ? 'pointer' : 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      if (dragDistance < 8) {
        const clickedIndex = getHitIndex(e.clientX, e.clientY);
        if (clickedIndex !== null) {
          if (clickedIndex === lastReportedIndex) {
            onSelectRef.current(safeProjects[clickedIndex]);
          } else {
            const targetBase = cards[clickedIndex].baseAngle;
            const currentTurns = Math.round(
              (targetAngleRef.current + targetBase) / (Math.PI * 2),
            );
            targetAngleRef.current = currentTurns * Math.PI * 2 - targetBase;
          }
        }
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', updateSize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderScene = (elapsed: number) => {
      currentAngle += (targetAngleRef.current - currentAngle) * 0.085;
      carousel.rotation.y = currentAngle;

      let frontIdx = 0;
      let maxZ = -Infinity;
      const worldVec = new THREE.Vector3();

      for (const card of cards) {
        card.group.getWorldPosition(worldVec);
        if (worldVec.z > maxZ) {
          maxZ = worldVec.z;
          frontIdx = card.index;
        }
      }

      if (frontIdx !== lastReportedIndex) {
        lastReportedIndex = frontIdx;
        setActiveIndex(frontIdx);
      }

      for (const card of cards) {
        const isCenter = card.index === frontIdx;
        const isHover = card.index === hoveredIndex;
        const targetScale = isCenter ? 1.08 : isHover ? 1.02 : 0.93;
        const targetY = isCenter
          ? Math.sin(elapsed * 1.4) * 0.05 + 0.08
          : 0;

        card.group.scale.lerp(
          new THREE.Vector3(targetScale, targetScale, targetScale),
          0.1,
        );
        card.group.position.y += (targetY - card.group.position.y) * 0.1;
        card.frameMat.emissiveIntensity +=
          ((isCenter ? 0.25 : isHover ? 0.14 : 0.02) -
            card.frameMat.emissiveIntensity) *
          0.12;
      }

      dust.rotation.y = elapsed * 0.03;
      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderScene(0);
    }

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (prefersReducedMotion || document.hidden || !isVisible) return;
      renderScene(clock.getElapsedTime());
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', updateSize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, [safeProjects]);

  const activeProject = safeProjects[activeIndex] ?? safeProjects[0];

  if (webglFailed) {
    return (
      <div className="studio-glass rounded-3xl p-8 text-center">
        <p className="text-sm text-[#5A5D68]">
          Trình duyệt chưa hỗ trợ WebGL 3D. Vui lòng chuyển sang chế độ{' '}
          <span className="font-semibold text-[#E84C2B]">Thanh Cuộn Filmstrip</span>{' '}
          để xem đầy đủ 9 dự án.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[540px] w-full overflow-hidden rounded-3xl border border-[#121318]/10 bg-[radial-gradient(ellipse_at_top,#ffffff_0%,#f2efe8_70%,#eae5db_100%)] shadow-[0_24px_60px_-24px_rgba(18,19,24,0.14)] sm:h-[600px]"
    >
      <canvas
        ref={canvasRef}
        data-testid="portfolio-three-canvas"
        className="block h-full w-full touch-pan-y"
      />

      {/* Top instruction pill */}
      <div className="pointer-events-none absolute top-5 right-5 left-5 flex items-center justify-between gap-3">
        <div className="studio-glass-soft inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#5A5D68]">
          <MoveHorizontal className="h-3.5 w-3.5 text-[#E84C2B]" />
          <span>Kéo xoay sân khấu 3D · Click để phát</span>
        </div>
        <div className="studio-glass-soft rounded-full px-3 py-1.5 font-mono text-xs font-semibold text-[#121318]">
          {String(activeIndex + 1).padStart(2, '0')} /{' '}
          {String(safeProjects.length).padStart(2, '0')}
        </div>
      </div>

      {/* Bottom floating studio HUD */}
      {activeProject && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6">
          <div className="studio-glass pointer-events-auto flex flex-col justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:p-5">
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#E84C2B]/25 bg-[#E84C2B]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#E84C2B]">
                  {activeProject.client}
                </span>
                <span className="rounded-full border border-[#121318]/10 bg-[#121318]/5 px-2.5 py-0.5 font-mono text-[11px] text-[#5A5D68]">
                  {activeProject.formatLabel}
                </span>
              </div>
              <h3 className="truncate text-lg font-bold text-[#121318] sm:text-xl">
                {activeProject.title}
              </h3>
              <p className="line-clamp-1 text-xs text-[#5A5D68] sm:text-sm">
                {activeProject.highlightNote}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepRotation(1)}
                aria-label="Video trước trong sân khấu 3D"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121318]/12 bg-white text-[#121318] transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepRotation(-1)}
                aria-label="Video tiếp theo trong sân khấu 3D"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#121318]/12 bg-white text-[#121318] transition hover:border-[#E84C2B] hover:text-[#E84C2B]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectVideo(activeProject)}
                className="inline-flex items-center gap-2 rounded-full bg-[#121318] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#121318]/15 transition hover:bg-[#E84C2B]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Xem Trực Tiếp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
