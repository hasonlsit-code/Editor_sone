import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const SUNLIT_AURORA_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const SUNLIT_AURORA_FRAGMENT = `
  precision highp float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(uResolution.xy, vec2(1.0));
    vec2 centered = uv - 0.5;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    centered.x *= aspect;

    vec2 flow = vec2(sin(uTime * 0.16) * 0.32, cos(uTime * 0.13) * 0.22);
    float n1 = fbm(centered * 1.65 + flow + uMouse * 0.12);
    float n2 = fbm(centered * 2.35 - flow * 0.75 + vec2(n1 * 0.55));

    // Warm sunlit gallery alabaster base
    vec3 alabaster = vec3(0.968, 0.961, 0.941);
    vec3 warmApricot = vec3(0.996, 0.82, 0.65);
    vec3 skyMist = vec3(0.75, 0.87, 0.99);
    vec3 softCoral = vec3(0.99, 0.78, 0.74);

    vec3 col = alabaster;
    col = mix(col, warmApricot, smoothstep(0.32, 0.92, n2) * 0.34);
    col = mix(col, skyMist, smoothstep(0.38, 0.94, n1) * 0.28);

    // Soft prismatic light flare behind the 3D lens sculpture
    vec2 lensCenter = vec2(aspect * 0.22, 0.02) + uMouse * 0.05;
    float distToLens = length(centered - lensCenter);
    float lightRibbon = exp(-abs(centered.y - lensCenter.y) * 7.5) * exp(-distToLens * 1.1);
    col = mix(col, softCoral, clamp(lightRibbon * 0.45, 0.0, 0.45));

    // Crisp luminous center-left lift for ultra-clean ink text legibility
    float leftClean = smoothstep(0.95, 0.15, length(centered - vec2(-aspect * 0.26, 0.0)));
    col = mix(col, vec3(0.985, 0.98, 0.965), leftClean * 0.45);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const LIGHT_BOKEH_VERTEX = `
  attribute float aScale;
  attribute float aTone;
  varying float vTone;
  varying float vAlpha;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vTone = aTone;
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + position.x * 1.3) * 0.16;
    pos.x += cos(uTime * 0.35 + position.z * 1.1) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
    vAlpha = clamp(1.0 - (-mvPosition.z / 16.0), 0.2, 0.75);
  }
`;

const LIGHT_BOKEH_FRAGMENT = `
  precision highp float;
  varying float vTone;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.08, d);
    vec3 vermilion = vec3(0.91, 0.30, 0.17);
    vec3 cobalt = vec3(0.15, 0.39, 0.92);
    vec3 champagne = vec3(0.85, 0.62, 0.28);

    vec3 col = mix(vermilion, cobalt, smoothstep(0.35, 0.72, vTone));
    col = mix(col, champagne, smoothstep(0.72, 1.0, vTone));

    gl_FragColor = vec4(col, soft * vAlpha * 0.48);
  }
`;

export const HeroCinemaScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    // 1. Bright Sunlit Aurora Backdrop Scene
    const bgScene = new THREE.Scene();
    const bgCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgUniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    };
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      uniforms: bgUniforms,
      vertexShader: SUNLIT_AURORA_VERTEX,
      fragmentShader: SUNLIT_AURORA_FRAGMENT,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // 2. Main 3D Brushed-Chrome & Optical Glass Cinema Sculpture
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 0, 8.6);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xe2ddd2, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.2);
    keyLight.position.set(4.5, 5.5, 5.5);
    scene.add(keyLight);

    const warmPoint = new THREE.PointLight(0xe84c2b, 18, 18, 1.5);
    warmPoint.position.set(3.8, -1.8, 3.6);
    scene.add(warmPoint);

    const coolPoint = new THREE.PointLight(0x2563eb, 16, 18, 1.5);
    coolPoint.position.set(-3.4, 2.6, 3.8);
    scene.add(coolPoint);

    const assembly = new THREE.Group();
    scene.add(assembly);

    const disposables: Array<{ dispose: () => void }> = [bgGeo, bgMat];

    // Studio satin titanium, ink-graphite, and vermilion materials
    const satinChromeMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb,
      metalness: 0.72,
      roughness: 0.24,
    });
    const studioInkMat = new THREE.MeshStandardMaterial({
      color: 0x1e2028,
      metalness: 0.55,
      roughness: 0.32,
    });
    const vermilionMat = new THREE.MeshStandardMaterial({
      color: 0xe84c2b,
      metalness: 0.38,
      roughness: 0.26,
      emissive: 0x7c1d0a,
      emissiveIntensity: 0.16,
    });
    const cobaltMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.42,
      roughness: 0.25,
    });
    disposables.push(satinChromeMat, studioInkMat, vermilionMat, cobaltMat);

    // Outer satin-chrome cinema lens gimbal ring
    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.052, 24, 120);
    const outerRing = new THREE.Mesh(outerRingGeo, satinChromeMat);
    assembly.add(outerRing);
    disposables.push(outerRingGeo);

    // Precision focus tick marks
    const tickGeo = new THREE.BoxGeometry(0.022, 0.095, 0.045);
    disposables.push(tickGeo);
    const tickGroup = new THREE.Group();
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const tick = new THREE.Mesh(
        tickGeo,
        isMajor ? vermilionMat : studioInkMat,
      );
      const radius = 2.29;
      tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      tick.rotation.z = angle + Math.PI / 2;
      if (isMajor) tick.scale.set(1.25, 1.5, 1.25);
      tickGroup.add(tick);
    }
    outerRing.add(tickGroup);

    // Middle vermilion precision ring
    const midRingGeo = new THREE.TorusGeometry(1.72, 0.032, 20, 100);
    const midRing = new THREE.Mesh(midRingGeo, vermilionMat);
    midRing.rotation.x = 0.28;
    assembly.add(midRing);
    disposables.push(midRingGeo);

    // Inner cobalt anamorphic ring
    const innerRingGeo = new THREE.TorusGeometry(1.3, 0.024, 18, 90);
    const innerRing = new THREE.Mesh(innerRingGeo, cobaltMat);
    innerRing.rotation.y = 0.36;
    assembly.add(innerRing);
    disposables.push(innerRingGeo);

    // 12 satin-ceramic iris blades
    const bladeGeo = new THREE.BoxGeometry(0.68, 0.19, 0.02);
    disposables.push(bladeGeo);
    const irisGroup = new THREE.Group();
    const blades: THREE.Mesh[] = [];
    const bladeCount = 12;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const blade = new THREE.Mesh(
        bladeGeo,
        i % 2 === 0 ? satinChromeMat : studioInkMat,
      );
      blade.position.set(
        Math.cos(angle) * 1.15,
        Math.sin(angle) * 1.15,
        (i % 2 === 0 ? 1 : -1) * 0.018,
      );
      blade.rotation.z = angle + 0.58;
      irisGroup.add(blade);
      blades.push(blade);
    }
    assembly.add(irisGroup);

    // Central faceted optical crystal prism + vermilion wireframe cage
    const prismGeo = new THREE.IcosahedronGeometry(0.66, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.06,
      roughness: 0.08,
      transmission: 0.88,
      ior: 1.5,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const prism = new THREE.Mesh(prismGeo, prismMat);
    assembly.add(prism);

    const cageGeo = new THREE.IcosahedronGeometry(0.76, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xe84c2b,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    assembly.add(cage);
    disposables.push(prismGeo, prismMat, cageGeo, cageMat);

    // 3. Soft Editorial Studio Dust Particles
    const particleCount = 130;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const tones = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
      scales[i] = 1.6 + Math.random() * 3.8;
      tones[i] = Math.random();
    }

    const bokehGeo = new THREE.BufferGeometry();
    bokehGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    bokehGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    bokehGeo.setAttribute('aTone', new THREE.BufferAttribute(tones, 1));

    const bokehUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
    };
    const bokehMat = new THREE.ShaderMaterial({
      uniforms: bokehUniforms,
      vertexShader: LIGHT_BOKEH_VERTEX,
      fragmentShader: LIGHT_BOKEH_FRAGMENT,
      transparent: true,
      depthWrite: false,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);
    disposables.push(bokehGeo, bokehMat);

    const updateSize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      bgUniforms.uResolution.value.set(width * dpr, height * dpr);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width >= 1024) {
        assembly.position.set(2.15, -0.04, 0);
        assembly.scale.setScalar(1.0);
      } else if (width >= 640) {
        assembly.position.set(0.95, 0.35, -0.8);
        assembly.scale.setScalar(0.84);
      } else {
        assembly.position.set(0, 1.1, -1.5);
        assembly.scale.setScalar(0.7);
      }
    };
    updateSize();

    const targetMouse = new THREE.Vector2(0, 0);
    const currentMouse = new THREE.Vector2(0, 0);
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouse.set(nx, ny);
    };

    const handleScroll = () => {
      const h = Math.max(container.clientHeight, 1);
      scrollFactor = Math.min(Math.max(window.scrollY / h, 0), 1.5);
    };

    window.addEventListener('resize', updateSize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 },
    );
    observer.observe(container);

    const renderFrame = (elapsed: number) => {
      currentMouse.lerp(targetMouse, 0.045);

      bgUniforms.uTime.value = elapsed;
      bgUniforms.uMouse.value.copy(currentMouse);
      bokehUniforms.uTime.value = elapsed;

      outerRing.rotation.z = elapsed * 0.08;
      outerRing.rotation.x = Math.sin(elapsed * 0.35) * 0.14;
      midRing.rotation.y = elapsed * 0.22;
      midRing.rotation.x = 0.3 + Math.cos(elapsed * 0.4) * 0.18;
      innerRing.rotation.z = -elapsed * 0.28;
      innerRing.rotation.y = 0.4 + Math.sin(elapsed * 0.5) * 0.22;

      irisGroup.rotation.z = elapsed * 0.12;
      const irisBreath = Math.sin(elapsed * 0.75) * 0.14;
      for (let i = 0; i < blades.length; i++) {
        const angle = (i / blades.length) * Math.PI * 2;
        blades[i].rotation.z = angle + 0.58 + irisBreath;
      }

      prism.rotation.x = elapsed * 0.32;
      prism.rotation.y = elapsed * 0.45;
      cage.rotation.x = -elapsed * 0.2;
      cage.rotation.y = elapsed * 0.26;

      assembly.rotation.y = currentMouse.x * 0.22;
      assembly.rotation.x = -currentMouse.y * 0.16 - scrollFactor * 0.2;

      camera.position.x = currentMouse.x * 0.22;
      camera.position.y = currentMouse.y * 0.14 - scrollFactor * 0.6;
      camera.lookAt(0, -scrollFactor * 0.25, 0);

      renderer.autoClear = false;
      renderer.clear();
      renderer.render(bgScene, bgCamera);
      renderer.clearDepth();
      renderer.render(scene, camera);
    };

    if (prefersReducedMotion) {
      renderFrame(1.2);
    }

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (prefersReducedMotion || document.hidden || !isVisible) return;
      renderFrame(clock.getElapsedTime());
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="aurora-light-fallback pointer-events-none absolute inset-0 overflow-hidden"
    >
      {!webglFailed && (
        <canvas
          ref={canvasRef}
          data-testid="hero-three-canvas"
          className="block h-full w-full"
        />
      )}
    </div>
  );
};
