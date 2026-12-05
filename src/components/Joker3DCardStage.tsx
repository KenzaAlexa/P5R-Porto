import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { p5Audio } from '../utils/p5Audio';

/**
 * Interactive 3D WebGL Diorama for Ren Amamiya / Joker Form!
 * Combines 3D Three.js rotating Persona blue flames, 3D orbiting playing cards,
 * 3D Velvet chains, 3D glowing crimson halo, and crisp multi-depth Ren Amamiya / Joker cutouts!
 */
export const Joker3DCardStage: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [personaMode, setPersonaMode] = useState<'joker' | 'ren'>('joker');
  const dragRotRef = useRef({ x: 0, y: 0, dragging: false, lastX: 0, lastY: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const w = container.clientWidth || 320;
    const h = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 50);
    camera.position.set(0, 0.2, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.0));
    const redSpot = new THREE.PointLight(0xe60012, 8, 25);
    redSpot.position.set(3, 2, 4);
    scene.add(redSpot);

    const blueFlameLight = new THREE.PointLight(0x00e5ff, 6, 25);
    blueFlameLight.position.set(-3, -1, 4);
    scene.add(blueFlameLight);

    const diorama = new THREE.Group();
    scene.add(diorama);

    // Load Official Ren Amamiya / Joker PNG Textures on Multi-Layer 3D Planes
    const loader = new THREE.TextureLoader();
    const jokerTex = loader.load('assets/images/joker-chain.png');
    const renTex = loader.load('assets/images/joker-face-cutin.png');

    const charGeo = new THREE.PlaneGeometry(3.2, 4.4);
    const charMat = new THREE.MeshBasicMaterial({
      map: personaMode === 'joker' ? jokerTex : renTex,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const charPlane = new THREE.Mesh(charGeo, charMat);
    charPlane.position.z = 0.25;
    diorama.add(charPlane);

    // Dramatic Red / White Shadow Silhouette Plane Behind Character in 3D Depth
    const silhouetteMat = new THREE.MeshBasicMaterial({
      map: personaMode === 'joker' ? jokerTex : renTex,
      color: 0xe60012,
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
    });
    const shadowPlane = new THREE.Mesh(charGeo, silhouetteMat);
    shadowPlane.position.set(0.24, -0.08, -0.25);
    diorama.add(shadowPlane);

    // 3D Orbiting Joker Calling Cards & Velvet Chains Around Ren Amamiya
    const cardsGroup = new THREE.Group();
    diorama.add(cardsGroup);
    const cardGeo = new THREE.BoxGeometry(0.42, 0.64, 0.03);
    const cardRedMat = new THREE.MeshStandardMaterial({ color: 0xe60012, roughness: 0.3 });
    const cardWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.3 });

    const orbitCards: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(cardGeo, i % 2 === 0 ? cardRedMat : cardWhiteMat);
      const a = (i / 8) * Math.PI * 2;
      m.position.set(Math.cos(a) * 2.1, (i % 3 - 1) * 0.9, Math.sin(a) * 1.4);
      m.rotation.set(Math.random(), a, Math.random());
      cardsGroup.add(m);
      orbitCards.push(m);
    }

    // Blue Persona Summoning Flame Particles Rising Around Him
    const flameCount = 130;
    const fPos = new Float32Array(flameCount * 3);
    for (let i = 0; i < flameCount; i++) {
      fPos[i * 3] = (Math.random() - 0.5) * 4.2;
      fPos[i * 3 + 1] = (Math.random() - 0.5) * 5.2;
      fPos[i * 3 + 2] = (Math.random() - 0.5) * 2.4;
    }
    const flameGeo = new THREE.BufferGeometry();
    flameGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
    const flameMat = new THREE.PointsMaterial({
      color: personaMode === 'joker' ? 0x00e5ff : 0xffe600,
      size: 0.14,
      transparent: true,
      opacity: 0.9,
    });
    const flames = new THREE.Points(flameGeo, flameMat);
    diorama.add(flames);

    const onResize = () => {
      if (!container) return;
      const nw = container.clientWidth || 320;
      const nh = container.clientHeight || 380;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      diorama.rotation.y = Math.sin(t * 0.9) * 0.28 + dragRotRef.current.y;
      diorama.rotation.x = Math.cos(t * 0.7) * 0.08 + dragRotRef.current.x;

      cardsGroup.rotation.y = t * 0.85;
      orbitCards.forEach((c, idx) => {
        c.rotation.x += 0.02;
        c.rotation.z += 0.015;
        c.position.y += Math.sin(t * 2 + idx) * 0.004;
      });

      const posAttr = flameGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < flameCount; i++) {
        let y = posAttr.getY(i) + 0.032;
        if (y > 2.6) y = -2.6;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      try {
        renderer.forceContextLoss();
      } catch {
        // Ignore
      }
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [personaMode]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: 'radial-gradient(circle at 50% 45%, #1d0409 0%, #050508 75%)',
        overflow: 'hidden',
      }}
      onPointerDown={(e) => {
        e.stopPropagation();
        dragRotRef.current.dragging = true;
        dragRotRef.current.lastX = e.clientX;
        dragRotRef.current.lastY = e.clientY;
      }}
      onPointerMove={(e) => {
        if (!dragRotRef.current.dragging) return;
        const dx = e.clientX - dragRotRef.current.lastX;
        const dy = e.clientY - dragRotRef.current.lastY;
        dragRotRef.current.lastX = e.clientX;
        dragRotRef.current.lastY = e.clientY;
        dragRotRef.current.y += dx * 0.012;
        dragRotRef.current.x = Math.max(-0.45, Math.min(0.45, dragRotRef.current.x + dy * 0.01));
      }}
      onPointerUp={() => {
        dragRotRef.current.dragging = false;
      }}
      onPointerLeave={() => {
        dragRotRef.current.dragging = false;
      }}
    >
      <div className="p5-halftone-crimson" style={{ position: 'absolute', inset: 0, opacity: 0.35 }} />

      <div ref={mountRef} style={{ position: 'relative', width: '100%', height: '100%', zIndex: 2 }} />

      {/* Quick Toggle Between Phantom Joker & Ren Amamiya (Shujin) */}
      <div
        style={{
          position: 'absolute',
          bottom: 10,
          left: 10,
          right: 10,
          zIndex: 5,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          className="font-mono-p5"
          style={{
            background: 'rgba(0,0,0,0.88)',
            color: 'var(--p5-gold)',
            padding: '4px 8px',
            fontSize: '0.62rem',
            fontWeight: 800,
            border: '1.5px solid #FFF',
          }}
        >
          DRAG 360° • 3D STAGE
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            p5Audio.playSummon();
            setPersonaMode((m) => (m === 'joker' ? 'ren' : 'joker'));
          }}
          className="font-display"
          style={{
            background: 'var(--p5-red)',
            color: '#FFF',
            border: '2px solid #FFF',
            padding: '4px 10px',
            fontSize: '0.78rem',
            cursor: 'pointer',
            transform: 'skewX(-8deg)',
          }}
        >
          {personaMode === 'joker' ? 'MODE: JOKER ▸ REN' : 'MODE: REN ▸ JOKER'}
        </button>
      </div>
    </div>
  );
};
