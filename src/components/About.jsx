import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import SectionHeader from './SectionHeader';
import { aboutLayers, profileData } from '../data/portfolioData';

function AboutCore3D() {
  const hostRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    const rangeObserver = new IntersectionObserver(
      ([entry]) => {
        setShouldRender(entry.isIntersecting);
      },
      { rootMargin: '320px 0px', threshold: 0.01 }
    );
    rangeObserver.observe(host);
    return () => rangeObserver.disconnect();
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !shouldRender || webglFailed) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return undefined;
    }

    const w = host.clientWidth || 320;
    const h = host.clientHeight || 320;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    const handleContextLost = (e) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
    camera.position.z = 5.4;

    const pLight1 = new THREE.PointLight(0x9747ff, 14, 18);
    pLight1.position.set(-3, 2, 3);
    const pLight2 = new THREE.PointLight(0x00e5ff, 14, 18);
    pLight2.position.set(3, -2, 3);
    scene.add(new THREE.AmbientLight(0xffffff, 0.7), pLight1, pLight2);

    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x456bff,
      metalness: 0.75,
      roughness: 0.18,
      clearcoat: 1,
      wireframe: false,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    scene.add(core);

    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wire);

    const ringGeo = new THREE.TorusGeometry(1.95, 0.03, 16, 90);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff4fd8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 3;
    scene.add(ring);

    let visible = true;
    let rafId = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(host);

    const handleResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 320;
      const nh = host.clientHeight || 320;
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
      core.rotation.y = t * 0.45;
      core.rotation.x = t * 0.25;
      wire.rotation.y = -t * 0.3;
      wire.rotation.z = t * 0.18;
      ring.rotation.z = t * 0.4;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      if (rafId) cancelAnimationFrame(rafId);
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      host.innerHTML = '';
    };
  }, [shouldRender, webglFailed]);

  return (
    <div
      ref={hostRef}
      className="w-full h-64 sm:h-72 flex items-center justify-center"
      aria-hidden="true"
    >
      {(!shouldRender || webglFailed) && (
        <div className="relative w-36 h-36 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#00E5FF]/45 animate-orbit-slow" />
          <div className="w-20 h-20 rounded-2xl rotate-45 bg-gradient-to-br from-[#456BFF] via-[#9747FF] to-[#00E5FF] shadow-[0_0_32px_rgba(69,107,255,0.45)]" />
        </div>
      )}
    </div>
  );
}

export default function About() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleParallax = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x: rx, y: ry });
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 / Identity & Mindset"
          title="About Me"
          subtitle="Blending full-stack engineering fundamentals with curiosity for AI and interactive digital craft."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive 3D Layered Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.02 }}
            transition={{ duration: 0.55 }}
            onMouseMove={handleParallax}
            onMouseLeave={() => setTilt({ x: 0, y: 0 })}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: 'transform 0.25s ease-out',
            }}
            className="lg:col-span-5 glass-card rounded-3xl p-6 sm:p-8 relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#9747FF]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-[#00E5FF]/20 blur-3xl"
            />

            <AboutCore3D />

            {/* Floating Glass Profile Layer */}
            <div className="relative z-10 mt-2 rounded-2xl border border-white/15 bg-[#090B18]/75 backdrop-blur-xl p-5 text-slate-100 space-y-2">
              <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#00E5FF]">
                {profileData.fullName}
              </p>
              <p className="text-lg font-display font-bold">
                Vel Tech University · B.Tech IT (4th Year)
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {profileData.title}
              </p>
            </div>
          </motion.div>

          {/* Right: Story + Layered 3D-styled Glass Panels */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.02 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-3xl p-7 sm:p-8 space-y-4"
            >
              <p className="text-base sm:text-lg text-[var(--text-primary)] leading-relaxed font-medium">
                {profileData.aboutIntro}
              </p>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {profileData.aboutApproach}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutLayers.map((layer, idx) => (
                <motion.div
                  key={layer.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.02 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  className="glass-card rounded-2xl p-5 relative overflow-hidden group hover:-translate-y-1"
                >
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r ${layer.accent}`}
                  />
                  <span className="text-[11px] font-mono-code font-semibold tracking-widest text-[var(--accent-cyan)]">
                    {layer.tag}
                  </span>
                  <h3 className="text-base font-bold text-[var(--text-primary)] mt-1.5">
                    {layer.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                    {layer.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
