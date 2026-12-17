import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const AURORA_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const AURORA_FRAGMENT = `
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

    // Subtle slow periodic drift + mouse influence
    vec2 flow = vec2(sin(uTime * 0.18) * 0.35, cos(uTime * 0.14) * 0.25);
    float n1 = fbm(centered * 1.9 + flow + uMouse * 0.14);
    float n2 = fbm(centered * 2.8 - flow * 0.8 + vec2(n1 * 0.65));

    // Deep obsidian base
    vec3 obsidian = vec3(0.027, 0.027, 0.036);
    vec3 warmTungsten = vec3(0.96, 0.65, 0.14);
    vec3 coolAnamorphic = vec3(0.14, 0.68, 0.92);

    // Anamorphic light streak positioned gently behind the 3D aperture
    vec2 lensCenter = vec2(aspect * 0.22, 0.02) + uMouse * 0.06;
    float distToLens = length(centered - lensCenter);
    float anamorphicStreak = exp(-abs(centered.y - lensCenter.y) * 9.5) * exp(-distToLens * 1.15);

    vec3 col = obsidian;
    col += warmTungsten * smoothstep(0.32, 0.88, n2) * 0.11;
    col += coolAnamorphic * smoothstep(0.38, 0.92, n1) * 0.075;
    col += mix(warmTungsten, coolAnamorphic, 0.38) * anamorphicStreak * 0.22;

    // Soft vignette so hero text contrast always stays crisp
    float vignette = smoothstep(1.35, 0.28, length(centered));
    col *= mix(0.45, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

const BOKEH_VERTEX = `
  attribute float aScale;
  attribute float aTone;
  varying float vTone;
  varying float vAlpha;
  uniform float uTime;
  uniform float uPixelRatio;

  void main() {
    vTone = aTone;
    vec3 pos = position;
    pos.y += sin(uTime * 0.45 + position.x * 1.4) * 0.16;
    pos.x += cos(uTime * 0.35 + position.z * 1.2) * 0.12;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));
    vAlpha = clamp(1.0 - (-mvPosition.z / 16.0), 0.18, 0.85);
  }
`;

const BOKEH_FRAGMENT = `
  precision highp float;
  varying float vTone;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float soft = smoothstep(0.5, 0.06, d);
    vec3 gold = vec3(0.96, 0.65, 0.14);
    vec3 cyan = vec3(0.22, 0.74, 0.97);
    vec3 ivory = vec3(0.96, 0.95, 0.92);

    vec3 col = mix(gold, cyan, smoothstep(0.35, 0.75, vTone));
    col = mix(col, ivory, smoothstep(0.75, 1.0, vTone));

    gl_FragColor = vec4(col, soft * vAlpha * 0.72);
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
    renderer.toneMappingExposure = 1.15;

    // 1. Background Aurora Scene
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
      vertexShader: AURORA_VERTEX,
      fragmentShader: AURORA_FRAGMENT,
      depthWrite: false,
      depthTest: false,
    });
    const bgQuad = new THREE.Mesh(bgGeo, bgMat);
    bgScene.add(bgQuad);

    // 2. Main 3D Cinema Aperture & Prism Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.set(0, 0, 8.6);

    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0xf5a623, 28, 20, 1.6);
    keyLight.position.set(4.5, 3.2, 4.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 22, 18, 1.6);
    rimLight.position.set(-3.2, -2.6, 3.5);
    scene.add(rimLight);

    const topSpot = new THREE.DirectionalLight(0xfff7ed, 1.2);
    topSpot.position.set(1, 5, 4);
    scene.add(topSpot);

    const assembly = new THREE.Group();
    scene.add(assembly);

    const disposables: Array<{ dispose: () => void }> = [bgGeo, bgMat];

    // Precision gunmetal & brushed tungsten materials
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x161922,
      metalness: 0.88,
      roughness: 0.28,
    });
    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xf5a623,
      metalness: 0.92,
      roughness: 0.22,
      emissive: 0x3f2404,
      emissiveIntensity: 0.4,
    });
    const tealAccentMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.8,
      roughness: 0.25,
      emissive: 0x082f49,
      emissiveIntensity: 0.55,
    });
    disposables.push(darkMetalMat, goldMetalMat, tealAccentMat);

    // Outer cinema gimbal ring
    const outerRingGeo = new THREE.TorusGeometry(2.15, 0.048, 24, 120);
    const outerRing = new THREE.Mesh(outerRingGeo, darkMetalMat);
    assembly.add(outerRing);
    disposables.push(outerRingGeo);

    // Precision focus tick marks around outer ring
    const tickGeo = new THREE.BoxGeometry(0.022, 0.09, 0.05);
    disposables.push(tickGeo);
    const tickGroup = new THREE.Group();
    const tickCount = 36;
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const tick = new THREE.Mesh(
        tickGeo,
        isMajor ? goldMetalMat : darkMetalMat,
      );
      const radius = 2.28;
      tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
      tick.rotation.z = angle + Math.PI / 2;
      if (isMajor) tick.scale.set(1.2, 1.5, 1.2);
      tickGroup.add(tick);
    }
    outerRing.add(tickGroup);

    // Middle tungsten gimbal ring
    const midRingGeo = new THREE.TorusGeometry(1.72, 0.032, 20, 100);
    const midRing = new THREE.Mesh(midRingGeo, goldMetalMat);
    midRing.rotation.x = 0.28;
    assembly.add(midRing);
    disposables.push(midRingGeo);

    // Inner anamorphic ring
    const innerRingGeo = new THREE.TorusGeometry(1.3, 0.024, 18, 90);
    const innerRing = new THREE.Mesh(innerRingGeo, tealAccentMat);
    innerRing.rotation.y = 0.36;
    assembly.add(innerRing);
    disposables.push(innerRingGeo);

    // 12 radial aperture iris blades
    const bladeGeo = new THREE.BoxGeometry(0.68, 0.19, 0.018);
    disposables.push(bladeGeo);
    const irisGroup = new THREE.Group();
    const blades: THREE.Mesh[] = [];
    const bladeCount = 12;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const blade = new THREE.Mesh(bladeGeo, darkMetalMat);
      blade.position.set(
        Math.cos(angle) * 1.15,
        Math.sin(angle) * 1.15,
        (i % 2 === 0 ? 1 : -1) * 0.016,
      );
      blade.rotation.z = angle + 0.58;
      irisGroup.add(blade);
      blades.push(blade);
    }
    assembly.add(irisGroup);

    // Central faceted optical prism + golden wireframe cage
    const prismGeo = new THREE.IcosahedronGeometry(0.64, 0);
    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef3c7,
      metalness: 0.12,
      roughness: 0.08,
      transmission: 0.82,
      ior: 1.52,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const prism = new THREE.Mesh(prismGeo, prismMat);
    assembly.add(prism);

    const cageGeo = new THREE.IcosahedronGeometry(0.74, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xf5a623,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    assembly.add(cage);
    disposables.push(prismGeo, prismMat, cageGeo, cageMat);

    // 3. Bokeh Cinema Dust Particle Field
    const particleCount = 170;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const tones = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1.5;
      scales[i] = 1.6 + Math.random() * 4.2;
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
      vertexShader: BOKEH_VERTEX,
      fragmentShader: BOKEH_FRAGMENT,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const bokehPoints = new THREE.Points(bokehGeo, bokehMat);
    scene.add(bokehPoints);
    disposables.push(bokehGeo, bokehMat);

    // Responsive sizing & framing
    const updateSize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      renderer.setSize(width, height, false);
      bgUniforms.uResolution.value.set(width * dpr, height * dpr);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      if (width >= 1024) {
        assembly.position.set(2.1, -0.05, 0);
        assembly.scale.setScalar(1.0);
      } else if (width >= 640) {
        assembly.position.set(0.9, 0.35, -0.8);
        assembly.scale.setScalar(0.84);
      } else {
        assembly.position.set(0, 1.05, -1.5);
        assembly.scale.setScalar(0.72);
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

    const handleVisibilityChange = () => {
      // rAF loop checks document.hidden directly
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const renderFrame = (elapsed: number) => {
      currentMouse.lerp(targetMouse, 0.045);

      bgUniforms.uTime.value = elapsed;
      bgUniforms.uMouse.value.copy(currentMouse);
      bokehUniforms.uTime.value = elapsed;

      // Subtle motion on aperture assembly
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

      keyLight.position.x = 4.2 + Math.cos(elapsed * 0.4) * 0.9;
      keyLight.position.y = 2.8 + Math.sin(elapsed * 0.5) * 0.8;

      camera.position.x = currentMouse.x * 0.24;
      camera.position.y = currentMouse.y * 0.16 - scrollFactor * 0.65;
      camera.lookAt(0, -scrollFactor * 0.3, 0);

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
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="aurora-fallback pointer-events-none absolute inset-0 overflow-hidden"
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
