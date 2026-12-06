import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const MODE_LABELS = {
  lpg: 'IoT Safety Hardware · ESP32 + MQ-2',
  coldchain: 'IoT + Blockchain Telemetry',
  skillverse: 'Multi-Role Learning Platform',
  clinic: 'Healthcare Full-Stack Architecture',
  campus: 'Campus Event & Spring Boot MVC',
  hotel: 'OOP Reservation Persistence',
};

function buildSceneGeometry(mode, root, track) {
  let pulseRing = null;
  const sensorNodes = [];
  const floatingItems = [];

  if (mode === 'lpg') {
    const bodyGeo = new THREE.CylinderGeometry(0.92, 0.92, 1.75, 40);
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0xff4d4d,
      metalness: 0.55,
      roughness: 0.28,
      clearcoat: 0.85,
    });
    track(bodyGeo, bodyMat);
    const cylinderBody = new THREE.Mesh(bodyGeo, bodyMat);
    cylinderBody.position.y = -0.15;
    root.add(cylinderBody);

    const domeGeo = new THREE.SphereGeometry(0.92, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2);
    track(domeGeo);
    const dome = new THREE.Mesh(domeGeo, bodyMat);
    dome.position.y = 0.72;
    dome.scale.y = 0.55;
    root.add(dome);

    const collarGeo = new THREE.TorusGeometry(0.45, 0.06, 16, 40);
    const collarMat = new THREE.MeshStandardMaterial({
      color: 0xff6b6b,
      metalness: 0.6,
      roughness: 0.3,
    });
    track(collarGeo, collarMat);
    const collar = new THREE.Mesh(collarGeo, collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.48;
    root.add(collar);

    const valveGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.42, 24);
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xffb74d,
      metalness: 0.92,
      roughness: 0.18,
    });
    track(valveGeo, brassMat);
    const valve = new THREE.Mesh(valveGeo, brassMat);
    valve.position.y = 1.32;
    root.add(valve);

    const modGeo = new THREE.BoxGeometry(0.68, 0.24, 0.48);
    const modMat = new THREE.MeshPhysicalMaterial({
      color: 0x101a38,
      metalness: 0.7,
      roughness: 0.22,
      emissive: 0x004e64,
      emissiveIntensity: 0.4,
    });
    track(modGeo, modMat);
    const mod = new THREE.Mesh(modGeo, modMat);
    mod.position.set(0.32, 1.56, 0);
    root.add(mod);

    const baseGeo = new THREE.CylinderGeometry(1.18, 1.24, 0.18, 40);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.25,
    });
    track(baseGeo, baseMat);
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -1.18;
    root.add(base);

    const pulseGeo = new THREE.TorusGeometry(1.42, 0.032, 16, 90);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.75,
    });
    track(pulseGeo, pulseMat);
    pulseRing = new THREE.Mesh(pulseGeo, pulseMat);
    pulseRing.rotation.x = Math.PI / 2.2;
    pulseRing.position.y = 0.65;
    root.add(pulseRing);

    const nodeGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    track(nodeGeo, nodeMat);
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(nodeGeo, nodeMat);
      s.userData = { angle: (i / 3) * Math.PI * 2, radius: 1.55 };
      root.add(s);
      sensorNodes.push(s);
    }
  } else if (mode === 'coldchain') {
    const boxGeo = new THREE.BoxGeometry(2.4, 1.25, 1.25);
    const boxMat = new THREE.MeshPhysicalMaterial({
      color: 0x99f6ff,
      metalness: 0.15,
      roughness: 0.12,
      transmission: 0.65,
      thickness: 0.9,
      ior: 1.4,
    });
    track(boxGeo, boxMat);
    const containerMesh = new THREE.Mesh(boxGeo, boxMat);
    containerMesh.position.y = -0.15;
    root.add(containerMesh);

    const frameGeo = new THREE.EdgesGeometry(boxGeo);
    const frameMat = new THREE.LineBasicMaterial({ color: 0x00e5ff });
    track(frameGeo, frameMat);
    containerMesh.add(new THREE.LineSegments(frameGeo, frameMat));

    const coreGeo = new THREE.BoxGeometry(1.7, 0.65, 0.65);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x456bff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.55,
      metalness: 0.5,
      roughness: 0.2,
    });
    track(coreGeo, coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.y = -0.15;
    root.add(coreMesh);

    const cubeGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
    const cubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x9747ff,
      metalness: 0.78,
      roughness: 0.16,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.35,
    });
    track(cubeGeo, cubeMat);
    for (let i = 0; i < 4; i++) {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      cube.position.set(-1.35 + i * 0.9, 1.15, 0);
      cube.userData = { baseY: 1.15, phase: i * 0.9 };
      root.add(cube);
      floatingItems.push(cube);
    }

    const lineGeo = new THREE.CylinderGeometry(0.025, 0.025, 2.75, 12);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xff4fd8 });
    track(lineGeo, lineMat);
    const chainLine = new THREE.Mesh(lineGeo, lineMat);
    chainLine.rotation.z = Math.PI / 2;
    chainLine.position.y = 1.15;
    root.add(chainLine);
  } else if (mode === 'skillverse') {
    const coreGeo = new THREE.OctahedronGeometry(0.85, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x9747ff,
      metalness: 0.85,
      roughness: 0.15,
      clearcoat: 1,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.3,
    });
    track(coreGeo, coreMat);
    root.add(new THREE.Mesh(coreGeo, coreMat));

    const plateGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.14, 24);
    const plateMat = new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff,
      metalness: 0.75,
      roughness: 0.18,
    });
    track(plateGeo, plateMat);
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.position.set(Math.cos(angle) * 1.45, -0.45 + i * 0.45, Math.sin(angle) * 1.45);
      plate.userData = { baseY: plate.position.y, phase: i * 1.2 };
      root.add(plate);
      floatingItems.push(plate);
    }

    const haloGeo = new THREE.TorusGeometry(1.72, 0.035, 16, 100);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0xff4fd8, transparent: true, opacity: 0.65 });
    track(haloGeo, haloMat);
    pulseRing = new THREE.Mesh(haloGeo, haloMat);
    pulseRing.rotation.x = Math.PI / 2.6;
    root.add(pulseRing);
  } else if (mode === 'clinic') {
    const armGeoA = new THREE.BoxGeometry(1.5, 0.46, 0.46);
    const armGeoB = new THREE.BoxGeometry(0.46, 1.5, 0.46);
    const crossMat = new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff,
      metalness: 0.65,
      roughness: 0.14,
      clearcoat: 1,
      emissive: 0x00607a,
      emissiveIntensity: 0.35,
    });
    track(armGeoA, crossMat);
    track(armGeoB);
    root.add(new THREE.Mesh(armGeoA, crossMat));
    root.add(new THREE.Mesh(armGeoB, crossMat));

    const ringGeo = new THREE.TorusGeometry(1.58, 0.04, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x9747ff, transparent: true, opacity: 0.7 });
    track(ringGeo, ringMat);
    pulseRing = new THREE.Mesh(ringGeo, ringMat);
    pulseRing.rotation.x = Math.PI / 3;
    root.add(pulseRing);

    const pillGeo = new THREE.SphereGeometry(0.16, 20, 20);
    const pillMat = new THREE.MeshStandardMaterial({
      color: 0xff4fd8,
      emissive: 0xff4fd8,
      emissiveIntensity: 0.3,
    });
    track(pillGeo, pillMat);
    for (let i = 0; i < 3; i++) {
      const node = new THREE.Mesh(pillGeo, pillMat);
      node.userData = { angle: (i / 3) * Math.PI * 2, radius: 1.58 };
      root.add(node);
      sensorNodes.push(node);
    }
  } else if (mode === 'campus') {
    const baseGeo = new THREE.CylinderGeometry(1.45, 1.55, 0.18, 6);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8, roughness: 0.25 });
    track(baseGeo, baseMat);
    const base = new THREE.Mesh(baseGeo, baseMat);
    base.position.y = -0.85;
    root.add(base);

    const pillarGeo = new THREE.CylinderGeometry(0.16, 0.2, 1.35, 16);
    const pillarMat = new THREE.MeshPhysicalMaterial({
      color: 0x456bff,
      metalness: 0.75,
      roughness: 0.18,
      clearcoat: 0.9,
    });
    track(pillarGeo, pillarMat);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(Math.cos(a) * 0.92, -0.1, Math.sin(a) * 0.92);
      root.add(pillar);
    }

    const domeGeo = new THREE.IcosahedronGeometry(0.55, 0);
    const domeMat = new THREE.MeshPhysicalMaterial({
      color: 0x00e5ff,
      metalness: 0.7,
      roughness: 0.15,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
    });
    track(domeGeo, domeMat);
    const hub = new THREE.Mesh(domeGeo, domeMat);
    hub.position.y = 0.85;
    hub.userData = { baseY: 0.85, phase: 0 };
    root.add(hub);
    floatingItems.push(hub);

    const haloGeo = new THREE.TorusGeometry(1.62, 0.032, 16, 90);
    const haloMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.6 });
    track(haloGeo, haloMat);
    pulseRing = new THREE.Mesh(haloGeo, haloMat);
    pulseRing.rotation.x = Math.PI / 2.2;
    root.add(pulseRing);
  } else {
    // Hotel Reservation System — Tiered Architectural Tower + Brass Key Ring
    const tiers = [
      { w: 1.5, h: 0.55, y: -0.7, color: 0xff9b42 },
      { w: 1.1, h: 0.65, y: -0.1, color: 0xff6b6b },
      { w: 0.72, h: 0.75, y: 0.6, color: 0x9747ff },
    ];
    tiers.forEach((tier, idx) => {
      const geo = new THREE.BoxGeometry(tier.w, tier.h, tier.w);
      const mat = new THREE.MeshPhysicalMaterial({
        color: tier.color,
        metalness: 0.75,
        roughness: 0.18,
        clearcoat: 0.9,
      });
      track(geo, mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = tier.y;
      mesh.rotation.y = idx * 0.35;
      root.add(mesh);
    });

    const ringGeo = new THREE.TorusGeometry(1.56, 0.045, 18, 90);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffb74d,
      metalness: 0.9,
      roughness: 0.18,
    });
    track(ringGeo, ringMat);
    pulseRing = new THREE.Mesh(ringGeo, ringMat);
    pulseRing.rotation.x = Math.PI / 2.7;
    root.add(pulseRing);
  }

  return { pulseRing, sensorNodes, floatingItems };
}

export default function ProjectVisual3D({ mode }) {
  const hostRef = useRef(null);
  const [shouldRenderWebGL, setShouldRenderWebGL] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const rangeObserver = new IntersectionObserver(
      ([entry]) => {
        setShouldRenderWebGL(entry.isIntersecting);
      },
      { rootMargin: '280px 0px', threshold: 0.01 }
    );
    rangeObserver.observe(host);

    return () => rangeObserver.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !shouldRenderWebGL || webglFailed) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const w = host.clientWidth || 460;
    const h = host.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 60);
    camera.position.set(0, 0.55, 6.4);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const envTarget = pmrem.fromScene(room, 0.04);
    scene.environment = envTarget.texture;
    room.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const keyLight = new THREE.PointLight(0x00e5ff, 16, 20);
    keyLight.position.set(3.5, 3, 4);
    const rimLight = new THREE.PointLight(0x9747ff, 16, 20);
    rimLight.position.set(-3.5, -2, 3);
    scene.add(keyLight, rimLight);

    const root = new THREE.Group();
    scene.add(root);

    const disposables = new Set();
    const track = (...items) => {
      items.forEach((item) => {
        if (item) disposables.add(item);
      });
    };

    const { pulseRing, sensorNodes, floatingItems } = buildSceneGeometry(mode, root, track);

    let pointerX = 0;
    let pointerY = 0;
    let visible = true;
    let rafId = null;

    const handleMove = (e) => {
      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    host.addEventListener('pointermove', handleMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(host);

    const handleResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 460;
      const nh = host.clientHeight || 340;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', handleResize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!visible) return;

      const t = reduced ? 0 : clock.getElapsedTime();
      root.rotation.y += (t * 0.28 + pointerX * 0.65 - root.rotation.y) * 0.08;
      root.rotation.x += (pointerY * 0.25 - root.rotation.x) * 0.08;

      if (pulseRing) {
        const s = 1 + Math.sin(t * 2.2) * 0.06;
        pulseRing.scale.set(s, s, 1);
      }

      sensorNodes.forEach((s) => {
        const a = s.userData.angle + t * 0.9;
        s.position.set(
          Math.cos(a) * s.userData.radius,
          (mode === 'lpg' ? 0.65 : 0) + Math.sin(t * 2 + a) * 0.14,
          Math.sin(a) * s.userData.radius
        );
      });

      floatingItems.forEach((c) => {
        c.rotation.x = t * 0.6 + c.userData.phase;
        c.rotation.y = t * 0.8 + c.userData.phase;
        c.position.y = c.userData.baseY + Math.sin(t * 1.8 + c.userData.phase) * 0.12;
      });

      renderer.render(scene, camera);
    };
    loop();

    return () => {
      observer.disconnect();
      host.removeEventListener('pointermove', handleMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      if (rafId) cancelAnimationFrame(rafId);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      host.innerHTML = '';
    };
  }, [mode, shouldRenderWebGL, webglFailed]);

  return (
    <div
      ref={hostRef}
      className="relative w-full h-72 sm:h-80 lg:h-[380px] flex items-center justify-center"
    >
      {(!shouldRenderWebGL || webglFailed) && (
        <div className="flex flex-col items-center justify-center gap-4 text-center px-6">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-dashed border-[#00E5FF]/50 animate-orbit-slow" />
            <span className="w-16 h-16 rounded-2xl rotate-12 bg-gradient-to-br from-[#9747FF] via-[#456BFF] to-[#00E5FF] shadow-[0_0_32px_rgba(0,229,255,0.45)]" />
          </div>
          <span className="text-xs font-mono-code text-slate-300">
            {MODE_LABELS[mode] || '3D Architecture Preview'}
          </span>
        </div>
      )}
    </div>
  );
}
