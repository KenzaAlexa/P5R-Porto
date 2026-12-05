import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SceneId } from '../data/portfolioData';

export type { SceneId };

interface MetaverseScene3DProps {
  theme: 'phantom' | 'velvet';
  activeScene: SceneId;
  intensityBurst: number;
}

function createTarotCanvasTexture(numeral: string, title: string, isVelvet: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isVelvet ? '#0b1847' : '#12080a';
  ctx.fillRect(0, 0, 256, 384);

  ctx.strokeStyle = isVelvet ? '#facc15' : '#f8f5ee';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 232, 360);

  ctx.strokeStyle = isVelvet ? '#38bdf8' : '#e60012';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 208, 336);

  ctx.fillStyle = isVelvet ? 'rgba(56,189,248,0.18)' : 'rgba(230,0,18,0.32)';
  for (let y = 40; y < 344; y += 18) {
    for (let x = 38; x < 220; x += 18) {
      ctx.beginPath();
      ctx.arc(x, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.save();
  ctx.translate(128, 188);
  ctx.fillStyle = isVelvet ? '#facc15' : '#e60012';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 64 : 26;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
    else ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#ffe600';
  ctx.font = 'bold 34px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(numeral, 128, 70);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px Impact, sans-serif';
  ctx.fillText(title, 128, 330);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createCallingCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e60012';
  ctx.fillRect(0, 0, 512, 320);

  ctx.fillStyle = 'rgba(0,0,0,0.24)';
  for (let y = 10; y < 320; y += 16) {
    for (let x = 10; x < 512; x += 16) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 18;
  ctx.strokeRect(10, 10, 492, 300);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeRect(24, 24, 464, 272);

  ctx.fillStyle = '#000000';
  ctx.fillRect(58, 72, 396, 68);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TAKE YOUR HEART', 256, 122);

  ctx.fillStyle = '#ffe600';
  ctx.font = 'bold 24px monospace';
  ctx.fillText('ALDINO ZAHRI', 256, 200);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('BACKEND & VFX', 256, 242);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

const SCENE_CAMERAS: Record<SceneId, { x: number; y: number; z: number; lookX: number; lookY: number }> = {
  status: { x: -1.4, y: 0.4, z: 14.5, lookX: 1.5, lookY: 0 },
  persona: { x: 3.4, y: 1.1, z: 12.6, lookX: 0.3, lookY: 0.2 },
  palaces: { x: 0.5, y: -1.6, z: 13.8, lookX: 0, lookY: 0.4 },
  oracle: { x: -2.8, y: 1.3, z: 12.2, lookX: -1.2, lookY: 0.4 },
  confidant: { x: 2.3, y: -1.0, z: 13.5, lookX: 0.4, lookY: -0.2 },
  calling: { x: 0, y: 0.8, z: 12.2, lookX: 0, lookY: 0 },
};

export const MetaverseScene3D: React.FC<MetaverseScene3DProps> = ({
  theme,
  activeScene,
  intensityBurst,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef(theme);
  const sceneRef = useRef<SceneId>(activeScene);
  const burstRef = useRef(intensityBurst);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    sceneRef.current = activeScene;
  }, [activeScene]);

  useEffect(() => {
    burstRef.current = intensityBurst;
  }, [intensityBurst]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 140);
    camera.position.set(-1.4, 0.4, 14.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.pointerEvents = 'none';
    renderer.domElement.style.zIndex = '1';
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(8, 12, 14);
    scene.add(keyLight);

    const crimsonLight = new THREE.PointLight(0xe60012, 7.5, 65);
    crimsonLight.position.set(6, 4, 11);
    scene.add(crimsonLight);

    const goldLight = new THREE.PointLight(0xffe600, 3.8, 55);
    goldLight.position.set(-8, -4, 11);
    scene.add(goldLight);

    // =========================================================================
    // 1. LARGE 3D JOKER DOMINO MASK + TOP HAT (Monumental Scale!)
    // =========================================================================
    const phantomGroup = new THREE.Group();
    phantomGroup.position.set(4.8, 0.4, 0.8);
    phantomGroup.scale.setScalar(1.3);
    scene.add(phantomGroup);

    const maskShape = new THREE.Shape();
    maskShape.moveTo(0, 0.35);
    maskShape.bezierCurveTo(0.8, 0.85, 2.2, 1.15, 2.7, 0.95);
    maskShape.bezierCurveTo(2.3, 0.15, 2.1, -0.55, 1.35, -0.78);
    maskShape.bezierCurveTo(0.6, -0.95, 0.25, -0.35, 0, -0.18);
    maskShape.bezierCurveTo(-0.25, -0.35, -0.6, -0.95, -1.35, -0.78);
    maskShape.bezierCurveTo(-2.1, -0.55, -2.3, 0.15, -2.7, 0.95);
    maskShape.bezierCurveTo(-2.2, 1.15, -0.8, 0.85, 0, 0.35);

    const leftEye = new THREE.Path();
    leftEye.moveTo(-1.7, 0.32);
    leftEye.lineTo(-0.55, 0.12);
    leftEye.lineTo(-0.75, -0.34);
    leftEye.lineTo(-1.55, -0.18);
    leftEye.closePath();
    maskShape.holes.push(leftEye);

    const rightEye = new THREE.Path();
    rightEye.moveTo(1.7, 0.32);
    rightEye.lineTo(0.55, 0.12);
    rightEye.lineTo(0.75, -0.34);
    rightEye.lineTo(1.55, -0.18);
    rightEye.closePath();
    maskShape.holes.push(rightEye);

    const maskGeo = new THREE.ExtrudeGeometry(maskShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 3,
    });
    maskGeo.center();

    const maskMesh = new THREE.Mesh(
      maskGeo,
      new THREE.MeshStandardMaterial({ color: 0xf8f5ee, roughness: 0.2, metalness: 0.32 })
    );
    phantomGroup.add(maskMesh);

    const backPlate = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 1.1, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4 })
    );
    backPlate.position.z = -0.18;
    phantomGroup.add(backPlate);

    const hatGroup = new THREE.Group();
    hatGroup.position.set(0.25, 2.2, -0.2);
    hatGroup.rotation.z = -0.22;
    hatGroup.rotation.x = 0.18;
    const hatBrim = new THREE.Mesh(
      new THREE.CylinderGeometry(2.05, 2.2, 0.12, 32),
      new THREE.MeshStandardMaterial({ color: 0x111116, metalness: 0.45, roughness: 0.4 })
    );
    const hatCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(1.36, 1.16, 1.52, 32),
      new THREE.MeshStandardMaterial({ color: 0x111116, metalness: 0.4, roughness: 0.45 })
    );
    hatCrown.position.y = 0.8;
    const hatRibbon = new THREE.Mesh(
      new THREE.CylinderGeometry(1.22, 1.19, 0.34, 32),
      new THREE.MeshStandardMaterial({ color: 0xe60012, emissive: 0x660008, roughness: 0.25 })
    );
    hatRibbon.position.y = 0.24;
    hatGroup.add(hatBrim, hatCrown, hatRibbon);
    phantomGroup.add(hatGroup);

    // =========================================================================
    // 2. LARGE 3D VELVET ROOM INTERLOCKING STEEL CHAINS
    // =========================================================================
    const chainGroup = new THREE.Group();
    scene.add(chainGroup);
    const chainMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      metalness: 0.9,
      roughness: 0.18,
    });
    const linkGeo = new THREE.TorusGeometry(0.52, 0.12, 12, 24);

    const buildChain = (start: THREE.Vector3, end: THREE.Vector3, links: number) => {
      const grp = new THREE.Group();
      for (let i = 0; i < links; i++) {
        const t = i / (links - 1);
        const link = new THREE.Mesh(linkGeo, chainMat);
        link.position.lerpVectors(start, end, t);
        link.scale.set(1.35, 0.85, 1);
        link.rotation.y = i % 2 === 0 ? 0.3 : 1.75;
        link.rotation.z = Math.atan2(end.y - start.y, end.x - start.x);
        grp.add(link);
      }
      return grp;
    };

    const chain1 = buildChain(new THREE.Vector3(-15, 9, -3), new THREE.Vector3(15, -7, 2.5), 28);
    const chain2 = buildChain(new THREE.Vector3(-13, -8, -3.5), new THREE.Vector3(14, 8, -1.5), 26);
    chainGroup.add(chain1, chain2);

    // =========================================================================
    // 3. LARGE 3D ROTATING RING OF 8 ARCANA TAROT CARDS
    // =========================================================================
    const tarotGroup = new THREE.Group();
    tarotGroup.position.set(1.5, 0.2, -2.5);
    scene.add(tarotGroup);

    const ARCANA_DEFS = [
      { n: '0', t: 'THE FOOL' },
      { n: 'I', t: 'MAGICIAN' },
      { n: 'III', t: 'EMPRESS' },
      { n: 'IV', t: 'EMPEROR' },
      { n: 'V', t: 'HIEROPHANT' },
      { n: 'VII', t: 'CHARIOT' },
      { n: 'XI', t: 'JUSTICE' },
      { n: 'XXI', t: 'THE WORLD' },
    ];

    const tarotMeshes: THREE.Mesh[] = [];
    const tarotRadius = 7.4;
    ARCANA_DEFS.forEach((def, idx) => {
      const tex = createTarotCanvasTexture(def.n, def.t, false);
      const cardMat = new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.28,
        metalness: 0.25,
        side: THREE.DoubleSide,
      });
      const card = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.65, 0.06), cardMat);
      const angle = (idx / ARCANA_DEFS.length) * Math.PI * 2;
      card.position.set(
        Math.cos(angle) * tarotRadius,
        Math.sin(idx * 1.1) * 1.5,
        Math.sin(angle) * tarotRadius
      );
      card.lookAt(0, card.position.y, 0);
      tarotGroup.add(card);
      tarotMeshes.push(card);
    });

    // =========================================================================
    // 4. 3D CALLING CARD + PALACE SHARDS + SPARKLE PARTICLES
    // =========================================================================
    const callingCardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 3.25, 0.14),
      new THREE.MeshStandardMaterial({
        map: createCallingCardTexture(),
        roughness: 0.28,
        metalness: 0.2,
      })
    );
    callingCardMesh.position.set(-4.6, -1.4, -4.5);
    callingCardMesh.rotation.y = 0.45;
    callingCardMesh.rotation.z = -0.14;
    scene.add(callingCardMesh);

    interface Shard {
      mesh: THREE.Mesh;
      base: THREE.Vector3;
      rot: THREE.Vector3;
      phase: number;
    }
    const shards: Shard[] = [];
    const shardGeo = new THREE.OctahedronGeometry(0.54, 0);
    for (let i = 0; i < 36; i++) {
      const color = i % 3 === 0 ? 0xe60012 : i % 3 === 1 ? 0x111116 : 0xffffff;
      const mesh = new THREE.Mesh(
        shardGeo,
        new THREE.MeshStandardMaterial({ color, flatShading: true, metalness: 0.5, roughness: 0.28 })
      );
      const x = (Math.random() - 0.5) * 32;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 16 - 3;
      mesh.position.set(x, y, z);
      mesh.scale.set(0.6 + Math.random(), 1.2 + Math.random(), 0.45);
      scene.add(mesh);
      shards.push({
        mesh,
        base: new THREE.Vector3(x, y, z),
        rot: new THREE.Vector3(Math.random() * 0.025, Math.random() * 0.025, Math.random() * 0.02),
        phase: Math.random() * Math.PI * 2,
      });
    }

    const starCount = 420;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 44;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 28;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 22 - 1;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xff2b3c, size: 0.18, transparent: true, opacity: 0.82 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let mx = 0;
    let my = 0;
    let smoothMx = 0;
    let smoothMy = 0;
    const onMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frame = 0;
    let lastBurst = burstRef.current;
    let burstEnergy = 0;
    const lookTarget = new THREE.Vector3();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (burstRef.current !== lastBurst) {
        lastBurst = burstRef.current;
        burstEnergy = 1.0;
      }
      burstEnergy *= 0.93;

      const isVelvet = themeRef.current === 'velvet';
      crimsonLight.color.setHex(isVelvet ? 0x2563eb : 0xe60012);
      goldLight.color.setHex(isVelvet ? 0x38bdf8 : 0xffe600);
      hatRibbon.material.color.setHex(isVelvet ? 0x2563eb : 0xe60012);
      starMat.color.setHex(isVelvet ? 0x60a5fa : 0xff2b3c);

      smoothMx += (mx - smoothMx) * 0.06;
      smoothMy += (my - smoothMy) * 0.06;
      const targetCam = SCENE_CAMERAS[sceneRef.current] || SCENE_CAMERAS.status;

      camera.position.x += (targetCam.x + smoothMx * 1.6 - camera.position.x) * 0.06;
      camera.position.y += (targetCam.y + smoothMy * 1.1 - camera.position.y) * 0.06;
      camera.position.z += (targetCam.z - burstEnergy * 1.8 - camera.position.z) * 0.06;

      lookTarget.x += (targetCam.lookX + smoothMx * 0.5 - lookTarget.x) * 0.08;
      lookTarget.y += (targetCam.lookY + smoothMy * 0.4 - lookTarget.y) * 0.08;
      camera.lookAt(lookTarget);

      phantomGroup.rotation.y = Math.sin(t * 0.85) * 0.35 + smoothMx * 0.45 + burstEnergy * Math.PI * 2;
      phantomGroup.rotation.x = Math.cos(t * 0.65) * 0.12 - smoothMy * 0.25;
      phantomGroup.position.y = 0.4 + Math.sin(t * 1.2) * 0.32;
      hatGroup.position.y = 2.15 + Math.sin(t * 1.6) * 0.12;

      tarotGroup.rotation.y += 0.005 + burstEnergy * 0.1;
      tarotMeshes.forEach((m, i) => {
        m.position.y = Math.sin(t * 1.1 + i) * 0.95;
      });
      chain1.rotation.x = Math.sin(t * 0.6) * 0.06 + burstEnergy * 0.45;
      chain2.rotation.y = Math.cos(t * 0.5) * 0.06 - burstEnergy * 0.45;

      callingCardMesh.rotation.y = 0.4 + Math.sin(t * 0.7) * 0.25 + burstEnergy * Math.PI;
      callingCardMesh.position.y = -1.3 + Math.cos(t * 1.1) * 0.28;

      for (let i = 0; i < shards.length; i++) {
        const s = shards[i];
        s.mesh.rotation.x += s.rot.x + burstEnergy * 0.08;
        s.mesh.rotation.y += s.rot.y + burstEnergy * 0.08;
        s.mesh.position.y = s.base.y + Math.sin(t + s.phase) * 0.6;
      }
      stars.rotation.y = t * 0.045;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      try {
        renderer.forceContextLoss();
      } catch {
        // Ignore if context already lost
      }
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} aria-hidden="true" />;
};
