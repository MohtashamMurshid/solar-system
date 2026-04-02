import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import type { Planet } from '../data/planets';
import { TEXTURE_URLS, BUMP_URLS } from '../data/planets';
import { createAtmosphereMaterial } from '../shaders/atmosphere';
import { generateNoiseTexture } from '../utils/textures';

interface PlanetDetailViewProps {
  planet: Planet;
  onBack: () => void;
}

function PlanetGlobe({ planet }: { planet: Planet }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
    camera.position.set(0, 0, 90);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 2.5);
    sun.position.set(50, 30, 80);
    scene.add(sun);

    const rim = new THREE.DirectionalLight(planet.color, 4);
    rim.position.set(-40, 20, -60);
    scene.add(rim);

    const loader = new THREE.TextureLoader();
    const geo = new THREE.SphereGeometry(planet.radius, 128, 128);
    const hasTexture = Boolean(TEXTURE_URLS[planet.id]);
    const texture = hasTexture
      ? loader.load(TEXTURE_URLS[planet.id])
      : generateNoiseTexture(planet.color);
    if (hasTexture && texture instanceof THREE.Texture) {
      texture.colorSpace = THREE.SRGBColorSpace;
    }
    const bumpTexture = BUMP_URLS[planet.id] ? loader.load(BUMP_URLS[planet.id]) : undefined;
    const skipBump = ['uranus', 'neptune'].includes(planet.id);

    const mat = new THREE.MeshStandardMaterial({
      map: texture,
      color: hasTexture ? 0xffffff : planet.color,
      roughness: 0.8,
      metalness: 0.1,
      bumpMap: bumpTexture ?? (skipBump ? null : texture),
      bumpScale: bumpTexture ? (planet.id === 'mercury' ? 0.5 : 2.0) : 0.5,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const atmosGeo = new THREE.SphereGeometry(planet.radius * 1.15, 64, 64);
    const atmosMat = createAtmosphereMaterial(planet.color);
    const atmosMesh = new THREE.Mesh(atmosGeo, atmosMat);
    scene.add(atmosMesh);

    let isDragging = false;
    let prev = { x: 0, y: 0 };

    const onDown = (e: MouseEvent) => {
      isDragging = true;
      prev = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => { isDragging = false; };
    const onMove = (e: MouseEvent) => {
      if (!isDragging) return;
      mesh.rotation.y += (e.clientX - prev.x) * 0.005;
      mesh.rotation.x += (e.clientY - prev.y) * 0.005;
      prev = { x: e.clientX, y: e.clientY };
    };

    renderer.domElement.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', onMove);

    let frameId: number;
    const tick = () => {
      if (!isDragging) mesh.rotation.y += 0.003;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frameId);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [planet]);

  return <div ref={containerRef} className="w-full h-full" />;
}

export default function PlanetDetailView({ planet, onBack }: PlanetDetailViewProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? el.scrollTop / max : 0);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  const { detail } = planet;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-0 z-50 bg-black text-white"
      >
        {/* Scroll container */}
        <div ref={scrollRef} className="h-full overflow-y-auto scroll-smooth detail-scroll">

          {/* ── Hero Section: Planet + Blog ── */}
          <section className="relative min-h-screen flex flex-col lg:flex-row items-center px-6 md:px-16 lg:px-24 pt-24 pb-16 gap-8 lg:gap-0">

            {/* Back button */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              onClick={onBack}
              className="absolute top-6 left-6 md:left-12 z-20 flex items-center gap-2 text-[10px] md:text-xs tracking-[0.3em] text-gray-400 hover:text-white transition-colors cursor-pointer group"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:-translate-x-1 transition-transform">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              BACK
            </motion.button>

            {/* Planet 3D Globe — left side on desktop, top on mobile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
              className="w-full lg:w-1/2 h-[40vh] lg:h-[80vh] flex-shrink-0 relative"
            >
              <PlanetGlobe planet={planet} />
              {/* Glow behind planet */}
              <div
                className="absolute inset-0 pointer-events-none rounded-full blur-3xl opacity-20"
                style={{ background: `radial-gradient(circle, ${planet.color} 0%, transparent 70%)` }}
              />
            </motion.div>

            {/* Text blog — right side */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-full lg:w-1/2 lg:pl-12 flex flex-col"
            >
              <p className="text-[9px] md:text-[10px] tracking-[0.4em] text-[#e89c51] mb-2">
                {planet.distance} FROM THE SUN
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[0.3em] font-thin mb-8" style={{ color: planet.color }}>
                {planet.name}
              </h1>

              <p className="text-sm md:text-base leading-relaxed text-gray-300 mb-10 max-w-lg">
                {detail.overview}
              </p>

              {/* Quick facts grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-5 mb-10">
                {detail.facts.map((fact) => (
                  <div key={fact.label}>
                    <p className="text-[9px] tracking-[0.3em] text-gray-500 mb-1">{fact.label.toUpperCase()}</p>
                    <p className="text-sm md:text-base text-white font-light">{fact.value}</p>
                  </div>
                ))}
              </div>

              {/* Scroll hint */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="flex items-center gap-2 text-[9px] tracking-[0.3em] text-gray-500 mt-auto"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
                SCROLL FOR TIMELINE
              </motion.div>
            </motion.div>
          </section>

          {/* ── Timeline Section ── */}
          <section className="relative px-6 md:px-16 lg:px-24 pt-16 pb-32">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-[9px] md:text-[10px] tracking-[0.4em] text-[#e89c51] mb-3">DISCOVERY & EXPLORATION</p>
              <h2 className="text-3xl md:text-5xl tracking-[0.3em] font-thin mb-16">TIMELINE</h2>
            </motion.div>

            {/* Timeline line */}
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gray-800">
                <motion.div
                  className="w-full bg-gradient-to-b from-[#e89c51] to-transparent"
                  style={{ height: `${Math.min(scrollProgress * 200, 100)}%` }}
                />
              </div>

              <div className="space-y-16 md:space-y-20">
                {detail.timeline.map((event, i) => (
                  <motion.div
                    key={`${event.year}-${i}`}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    className="relative pl-12 md:pl-20"
                  >
                    {/* Dot on the line */}
                    <div
                      className="absolute left-2.5 md:left-6 top-1 w-3 h-3 md:w-4 md:h-4 rounded-full border-2"
                      style={{ borderColor: planet.color, background: `${planet.color}33` }}
                    />

                    <p
                      className="text-2xl md:text-4xl font-thin tracking-[0.2em] mb-2"
                      style={{ color: planet.color }}
                    >
                      {event.year}
                    </p>
                    <h3 className="text-base md:text-lg tracking-[0.2em] text-white mb-3 font-light">
                      {event.title.toUpperCase()}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-gray-400 max-w-2xl">
                      {event.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* End mark */}
            <div className="flex justify-center mt-24">
              <div className="w-16 h-px" style={{ background: planet.color }} />
            </div>
          </section>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
