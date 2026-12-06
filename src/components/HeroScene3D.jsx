import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function HeroScene3D({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const themeRefs = useRef({ renderer: null, ambient: null, particleMat: null });
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const { renderer, ambient, particleMat } = themeRefs.current;
    if (renderer) {
      renderer.toneMappingExposure = theme === 'dark' ? 1.2 : 1.05;
    }
    if (ambient) {
      ambient.intensity = theme === 'dark' ? 0.55 : 0.9;
    }
    if (particleMat) {
      particleMat.opacity = theme === 'dark' ? 0.85 : 0.65;
    }
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === 'dark' ? 1.2 : 1.05;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.8);

    // Procedural Studio Environment for crisp glossy chrome & iridescent glass reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Atmospheric lighting
    const ambient = new THREE.AmbientLight(0xffffff, theme === 'dark' ? 0.55 : 0.9);
    scene.add(ambient);

    const violetLight = new THREE.PointLight(0x9747ff, 18, 22);
    violetLight.position.set(-4.2, 3.2, 4.0);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x00e5ff, 16, 22);
    cyanLight.position.set(4.5, -2.5, 4.5);
    scene.add(cyanLight);

    const pinkLight = new THREE.PointLight(0xff4fd8, 12, 18);
    pinkLight.position.set(0, 4.2, -2.0);
    scene.add(pinkLight);

    // Master Pivot Group for smooth mouse & scroll interaction
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Large Glossy Chrome Sphere
    const chromeGeo = new THREE.SphereGeometry(1.32, 64, 64);
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6ecff,
      metalness: 1.0,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.85,
    });
    const chromeSphere = new THREE.Mesh(chromeGeo, chromeMat);
    chromeSphere.position.set(0, 0.05, 0);
    masterGroup.add(chromeSphere);

    // 2. Iridescent Glass Orb orbiting in front-right
    const glassGeo = new THREE.SphereGeometry(0.68, 48, 48);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xc2f5ff,
      metalness: 0.05,
      roughness: 0.06,
      transmission: 0.88,
      thickness: 1.6,
      ior: 1.48,
      iridescence: 1.0,
      iridescenceIOR: 1.42,
      iridescenceThicknessRange: [120, 620],
      envMapIntensity: 1.7,
    });
    const glassOrb = new THREE.Mesh(glassGeo, glassMat);
    glassOrb.position.set(1.95, -0.75, 1.15);
    masterGroup.add(glassOrb);

    // 3. Metallic Torus Rings
    const torusGeo1 = new THREE.TorusGeometry(2.35, 0.055, 24, 120);
    const torusMat1 = new THREE.MeshStandardMaterial({
      color: 0x9747ff,
      metalness: 0.92,
      roughness: 0.16,
      emissive: 0x3b1278,
      emissiveIntensity: 0.35,
    });
    const torusRing1 = new THREE.Mesh(torusGeo1, torusMat1);
    torusRing1.rotation.set(Math.PI / 3.1, Math.PI / 6, 0);
    masterGroup.add(torusRing1);

    const torusGeo2 = new THREE.TorusGeometry(2.82, 0.036, 20, 120);
    const torusMat2 = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      metalness: 0.9,
      roughness: 0.18,
      emissive: 0x005f73,
      emissiveIntensity: 0.35,
    });
    const torusRing2 = new THREE.Mesh(torusGeo2, torusMat2);
    torusRing2.rotation.set(-Math.PI / 3.5, Math.PI / 4, 0.3);
    masterGroup.add(torusRing2);

    // 4. Floating Geometric Structures
    const shapes = [];
    const shapeConfigs = [
      {
        geo: new THREE.OctahedronGeometry(0.36, 0),
        color: 0xff4fd8,
        pos: [-2.15, 1.45, 0.65],
      },
      {
        geo: new THREE.IcosahedronGeometry(0.32, 0),
        color: 0x456bff,
        pos: [2.25, 1.55, -0.45],
      },
      {
        geo: new THREE.OctahedronGeometry(0.26, 0),
        color: 0xff9b42,
        pos: [-1.85, -1.55, 0.9],
      },
      {
        geo: new THREE.TetrahedronGeometry(0.3, 0),
        color: 0x00e5ff,
        pos: [0.25, 2.25, -0.7],
      },
    ];

    shapeConfigs.forEach((cfg, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: cfg.color,
        metalness: 0.72,
        roughness: 0.18,
        clearcoat: 0.9,
        emissive: cfg.color,
        emissiveIntensity: 0.18,
      });
      const mesh = new THREE.Mesh(cfg.geo, mat);
      mesh.position.set(...cfg.pos);
      mesh.userData = { baseY: cfg.pos[1], phase: idx * 1.35 };
      masterGroup.add(mesh);
      shapes.push(mesh);
    });

    // 5. Glowing Particle Field
    const particleCount = 140;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x9747ff),
      new THREE.Color(0x00e5ff),
      new THREE.Color(0xff4fd8),
      new THREE.Color(0x456bff),
    ];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 3.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
      const col = palette[i % palette.length];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: theme === 'dark' ? 0.85 : 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    themeRefs.current = { renderer, ambient, particleMat };

    // Mouse & Scroll Interaction State
    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;
    let isVisible = true;
    let rafId = null;

    const handlePointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerX = nx;
      pointerY = ny;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 700, 1.2);
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      rafId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;

      const t = reducedMotion ? 0 : clock.getElapsedTime();

      const targetRotY = pointerX * 0.38 + scrollFactor * 0.65;
      const targetRotX = -pointerY * 0.28 + scrollFactor * 0.25;
      masterGroup.rotation.y += (targetRotY - masterGroup.rotation.y) * 0.06;
      masterGroup.rotation.x += (targetRotX - masterGroup.rotation.x) * 0.06;
      masterGroup.position.y = Math.sin(t * 0.9) * 0.14 - scrollFactor * 0.35;

      torusRing1.rotation.z = t * 0.22;
      torusRing2.rotation.z = -t * 0.18;

      glassOrb.position.x = Math.cos(t * 0.55) * 2.05;
      glassOrb.position.z = Math.sin(t * 0.55) * 1.45;
      glassOrb.position.y = Math.sin(t * 0.95) * 0.55 - 0.35;

      shapes.forEach((mesh) => {
        const { baseY, phase } = mesh.userData;
        mesh.rotation.x = t * 0.45 + phase;
        mesh.rotation.y = t * 0.6 + phase;
        mesh.position.y = baseY + Math.sin(t * 1.2 + phase) * 0.22;
      });

      particles.rotation.y = t * 0.05;
      particles.rotation.x = pointerY * 0.08;

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      themeRefs.current = { renderer: null, ambient: null, particleMat: null };
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      if (rafId) cancelAnimationFrame(rafId);

      chromeGeo.dispose();
      chromeMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      torusGeo1.dispose();
      torusMat1.dispose();
      torusGeo2.dispose();
      torusMat2.dispose();
      shapes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="relative w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[540px] flex items-center justify-center">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#9747FF]/45 animate-orbit-slow" />
          <div className="absolute inset-6 rounded-full border border-[#00E5FF]/45 animate-orbit-reverse" />
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-[#9747FF] via-[#456BFF] to-[#00E5FF] shadow-[0_0_60px_rgba(0,229,255,0.45)] opacity-90" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D chrome sphere, iridescent glass orb, and orbital geometric scene"
      className="w-full h-full min-h-[360px] sm:min-h-[440px] lg:min-h-[540px]"
    />
  );
}
