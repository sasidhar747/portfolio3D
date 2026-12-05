import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export default function ProjectVisual3D({ mode }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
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

    const disposables = [];
    const track = (geo, mat) => {
      disposables.push(geo, mat);
      return { geo, mat };
    };

    let pulseRing = null;
    let sensorNodes = [];
    let chainCubes = [];

    if (mode === 'lpg') {
      // 3D Domestic LPG Cylinder + Smart Regulator + MQ-2 + Load Cell Base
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

      // Dome top & bottom
      const domeGeo = new THREE.SphereGeometry(0.92, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2);
      track(domeGeo, bodyMat);
      const dome = new THREE.Mesh(domeGeo, bodyMat);
      dome.position.y = 0.72;
      dome.scale.y = 0.55;
      root.add(dome);

      // Protective Collar Ring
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

      // Smart Regulator Valve + Solenoid Assembly (Chrome & Brass)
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

      // ESP32 / Smart Regulator Module Box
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

      // Load Cell Base Platform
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

      // Glowing Gas Detection Pulse Ring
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

      // Sensor Indicator Nodes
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
      // 3D Refrigerated Container + IoT Beacons + Blockchain Cubes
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
      disposables.push(frameGeo, frameMat);
      const wireframe = new THREE.LineSegments(frameGeo, frameMat);
      containerMesh.add(wireframe);

      // Refrigerated Thermal Core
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

      // Floating Blockchain Ledger Cubes above container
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
        chainCubes.push(cube);
      }

      // Connecting Ledger Line
      const lineGeo = new THREE.CylinderGeometry(0.025, 0.025, 2.75, 12);
      const lineMat = new THREE.MeshBasicMaterial({ color: 0xff4fd8 });
      track(lineGeo, lineMat);
      const chainLine = new THREE.Mesh(lineGeo, lineMat);
      chainLine.rotation.z = Math.PI / 2;
      chainLine.position.y = 1.15;
      root.add(chainLine);
    } else {
      // Modern Full-Stack / Software 3D Architectural Polyhedron + Orbital Rings
      const colorMap = {
        skillverse: 0x9747ff,
        clinic: 0x00e5ff,
        campus: 0x456bff,
        hotel: 0xff9b42,
      };
      const accentHex = colorMap[mode] || 0x9747ff;

      const knotGeo = new THREE.TorusKnotGeometry(0.95, 0.28, 120, 24);
      const knotMat = new THREE.MeshPhysicalMaterial({
        color: accentHex,
        metalness: 0.85,
        roughness: 0.14,
        clearcoat: 1,
        envMapIntensity: 1.6,
      });
      track(knotGeo, knotMat);
      const knot = new THREE.Mesh(knotGeo, knotMat);
      root.add(knot);

      const haloGeo = new THREE.TorusGeometry(1.72, 0.03, 16, 100);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.55,
      });
      track(haloGeo, haloMat);
      pulseRing = new THREE.Mesh(haloGeo, haloMat);
      pulseRing.rotation.x = Math.PI / 3;
      root.add(pulseRing);
    }

    let pointerX = 0;
    let pointerY = 0;
    let visible = true;
    let rafId = null;

    const handleMove = (e) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };
    host.addEventListener('pointermove', handleMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.05 }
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
          0.65 + Math.sin(t * 2 + a) * 0.14,
          Math.sin(a) * s.userData.radius
        );
      });

      chainCubes.forEach((c) => {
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
      if (rafId) cancelAnimationFrame(rafId);
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [mode]);

  return <div ref={hostRef} className="w-full h-72 sm:h-80 lg:h-[380px]" />;
}
