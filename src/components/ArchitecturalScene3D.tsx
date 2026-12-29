import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type SceneMode = 'monolith' | 'blueprint' | 'neural';

interface ArchitecturalScene3DProps {
  mode: SceneMode;
  theme: 'dark' | 'light';
  ariaLabel: string;
}

export const ArchitecturalScene3D: React.FC<ArchitecturalScene3DProps> = ({
  mode,
  theme,
  ariaLabel,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SceneMode>(mode);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    THREE.ColorManagement.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;
    renderer.setSize(width, height);

    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', ariaLabel);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 7.6);

    // Studio 3-point architectural lighting
    const hemiLight = new THREE.HemisphereLight(0xa5c8ff, 0x161b26, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x66a3ff, 2.4);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const brassRimLight = new THREE.DirectionalLight(0xf0b27a, 1.9);
    brassRimLight.position.set(-6, -3, -4);
    scene.add(brassRimLight);

    const coreLight = new THREE.PointLight(0x38bdf8, 3.2, 12);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    // Root monument group
    const monument = new THREE.Group();
    scene.add(monument);

    // 1. Parametric Cantilevered Architectural Tower Slabs (Civil Engineering)
    const slabCount = 7;
    const slabEntries: {
      group: THREE.Group;
      mesh: THREE.Mesh;
      solidMat: THREE.MeshStandardMaterial;
      edgeMat: THREE.LineBasicMaterial;
      baseY: number;
      baseRotY: number;
      baseOffsetX: number;
      baseOffsetZ: number;
    }[] = [];

    for (let i = 0; i < slabCount; i++) {
      const t = i / (slabCount - 1) - 0.5; // -0.5 .. 0.5
      const w = 2.35 - Math.abs(t) * 0.72 + (i % 2 === 0 ? 0.18 : -0.1);
      const d = 1.65 - Math.abs(t) * 0.45 + (i % 2 === 1 ? 0.22 : -0.05);
      const h = 0.16;

      const slabGroup = new THREE.Group();
      const boxGeo = new THREE.BoxGeometry(w, h, d);
      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x141a26,
        roughness: 0.34,
        metalness: 0.72,
        transparent: true,
        opacity: 0.94,
      });

      const mesh = new THREE.Mesh(boxGeo, solidMat);
      slabGroup.add(mesh);

      // Glowing CAD wireframe edges
      const edgesGeo = new THREE.EdgesGeometry(boxGeo);
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0x4f8bff,
        transparent: true,
        opacity: 0.62,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgeMat);
      slabGroup.add(edges);

      const baseY = t * 2.9;
      const baseRotY = t * 0.65;
      const baseOffsetX = Math.sin(i * 1.15) * 0.24;
      const baseOffsetZ = Math.cos(i * 1.15) * 0.16;

      slabGroup.position.set(baseOffsetX, baseY, baseOffsetZ);
      slabGroup.rotation.y = baseRotY;
      monument.add(slabGroup);

      slabEntries.push({
        group: slabGroup,
        mesh,
        solidMat,
        edgeMat,
        baseY,
        baseRotY,
        baseOffsetX,
        baseOffsetZ,
      });
    }

    // 2. Vertical Structural Steel Columns & Diagonal Seismic Bracing Trusses
    const trussGroup = new THREE.Group();
    const colGeo = new THREE.CylinderGeometry(0.024, 0.024, 3.45, 10);
    const colMat = new THREE.MeshStandardMaterial({
      color: 0xd9a870,
      roughness: 0.28,
      metalness: 0.88,
      transparent: true,
      opacity: 0.88,
    });

    const colCoords: [number, number][] = [
      [-0.86, -0.58],
      [0.86, -0.58],
      [0.86, 0.58],
      [-0.86, 0.58],
    ];
    colCoords.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(colGeo, colMat);
      col.position.set(cx, 0, cz);
      trussGroup.add(col);
    });

    // Diagonal cross-bracing vectors
    const bracePositions: number[] = [];
    const tiers = [-1.45, -0.48, 0.48, 1.45];
    for (let k = 0; k < tiers.length - 1; k++) {
      const y0 = tiers[k];
      const y1 = tiers[k + 1];
      for (let c = 0; c < colCoords.length; c++) {
        const [x0, z0] = colCoords[c];
        const [x1, z1] = colCoords[(c + 1) % colCoords.length];
        bracePositions.push(x0, y0, z0, x1, y1, z1);
        bracePositions.push(x1, y0, z1, x0, y1, z0);
      }
    }
    const braceGeo = new THREE.BufferGeometry();
    braceGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(bracePositions, 3)
    );
    const braceMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.32,
    });
    const braces = new THREE.LineSegments(braceGeo, braceMat);
    trussGroup.add(braces);
    monument.add(trussGroup);

    // 3. Central AI Neural Core (Crystalline Icosahedron + Synaptic Nodes)
    const neuralGroup = new THREE.Group();
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    const coreSolidMat = new THREE.MeshStandardMaterial({
      color: 0x1e40af,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.75,
      roughness: 0.18,
      metalness: 0.65,
      flatShading: true,
      transparent: true,
      opacity: 0.85,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreSolidMat);
    neuralGroup.add(coreMesh);

    const coreWireGeo = new THREE.IcosahedronGeometry(0.76, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    neuralGroup.add(coreWire);

    // Synaptic node cloud around core
    const nodeCount = 44;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeVecs: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.15 + (i % 3) * 0.24;
      const vx = radius * Math.sin(phi) * Math.cos(theta);
      const vy = radius * Math.cos(phi) * 1.15;
      const vz = radius * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3] = vx;
      nodePositions[i * 3 + 1] = vy;
      nodePositions[i * 3 + 2] = vz;
      nodeVecs.push(new THREE.Vector3(vx, vy, vz));
    }

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    const nodesMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.065,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });
    const nodePoints = new THREE.Points(nodesGeo, nodesMat);
    neuralGroup.add(nodePoints);

    // Synaptic connection filaments
    const synapseCoords: number[] = [];
    for (let i = 0; i < nodeVecs.length; i++) {
      for (let j = i + 1; j < nodeVecs.length; j++) {
        if (nodeVecs[i].distanceTo(nodeVecs[j]) < 0.98) {
          synapseCoords.push(
            nodeVecs[i].x,
            nodeVecs[i].y,
            nodeVecs[i].z,
            nodeVecs[j].x,
            nodeVecs[j].y,
            nodeVecs[j].z
          );
        }
      }
    }
    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(synapseCoords, 3)
    );
    const synapseMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.26,
    });
    const synapseLines = new THREE.LineSegments(synapseGeo, synapseMat);
    neuralGroup.add(synapseLines);
    monument.add(neuralGroup);

    // 4. Orbital Architectural Datum Rings
    const ring1Geo = new THREE.TorusGeometry(2.38, 0.009, 8, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x4f8bff,
      transparent: true,
      opacity: 0.36,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.38, 0.3, 0);
    monument.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.75, 0.007, 8, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xe2a86b,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, -0.45, 0.2);
    monument.add(ring2);

    // 5. Floating Spatial Blueprint Dust Field
    const dustCount = 220;
    const dustArr = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustArr[i * 3] = (Math.random() - 0.5) * 14;
      dustArr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustArr[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustArr, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.032,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);

    // Interactive pointer drag & parallax state
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let userRotY = 0.45;
    let userRotX = 0.14;
    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        dragVelX = dx * 0.0085;
        dragVelY = dy * 0.0065;
        userRotY += dragVelX;
        userRotX = Math.max(-0.85, Math.min(0.85, userRotX + dragVelY));
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(window.innerHeight * 1.4, 1));
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clock = new THREE.Clock();
    let rafId = 0;

    // Smoothed animation scalars
    let explodeLevel = 0;
    let blueprintLevel = 0;
    let neuralLevel = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const activeMode = modeRef.current;
      const isDark = themeRef.current === 'dark';

      // Target interpolation scalars for smooth mode morphing
      const targetExplode = activeMode === 'neural' ? 1 : 0;
      const targetBlueprint = activeMode === 'blueprint' ? 1 : 0;
      const targetNeural = activeMode === 'neural' ? 1 : 0;

      const lerpRate = Math.min(1, dt * 4.5);
      explodeLevel += (targetExplode - explodeLevel) * lerpRate;
      blueprintLevel += (targetBlueprint - blueprintLevel) * lerpRate;
      neuralLevel += (targetNeural - neuralLevel) * lerpRate;

      // Inertial spin + gentle architectural auto-orbit
      if (!isDragging) {
        userRotY += dragVelX + (reducedMotion ? 0 : dt * (0.22 + neuralLevel * 0.25));
        userRotX = Math.max(-0.85, Math.min(0.85, userRotX + dragVelY));
        dragVelX *= 0.93;
        dragVelY *= 0.93;
      }

      monument.rotation.y += (userRotY + pointerX * 0.28 + scrollFactor * 0.85 - monument.rotation.y) * 0.08;
      monument.rotation.x += (userRotX - pointerY * 0.16 + scrollFactor * 0.22 - monument.rotation.x) * 0.08;
      monument.position.y = Math.sin(elapsed * 0.9) * (reducedMotion ? 0 : 0.09);

      // Update architectural slabs for Monolith / Blueprint / Exploded Neural
      slabEntries.forEach((s, idx) => {
        const sign = idx % 2 === 0 ? 1 : -1;
        const spreadY = s.baseY * (1 + explodeLevel * 0.58);
        const radialPush = explodeLevel * 0.92;
        const targetX = s.baseOffsetX + sign * radialPush;
        const targetZ = s.baseOffsetZ + (idx - 3) * explodeLevel * 0.14;
        const targetRot = s.baseRotY + explodeLevel * sign * 0.45 + Math.sin(elapsed * 0.6 + idx) * 0.03;

        s.group.position.set(targetX, spreadY, targetZ);
        s.group.rotation.y = targetRot;

        const baseSolidOpacity = isDark ? 0.92 : 0.88;
        s.solidMat.opacity =
          baseSolidOpacity * (1 - blueprintLevel * 0.92) * (1 - explodeLevel * 0.42);
        s.solidMat.color.setHex(isDark ? 0x131926 : 0xe4dfd4);
        s.solidMat.roughness = isDark ? 0.34 : 0.48;
        s.solidMat.metalness = isDark ? 0.72 : 0.24;

        s.edgeMat.opacity = 0.45 + blueprintLevel * 0.55 + neuralLevel * 0.2;
        s.edgeMat.color.setHex(
          blueprintLevel > 0.4 ? 0x38bdf8 : isDark ? 0x5c8fff : 0x1b45b8
        );
      });

      // Structural trusses & columns react to Blueprint/Neural mode
      colMat.opacity = (1 - explodeLevel * 0.72) * (isDark ? 0.9 : 0.85);
      braceMat.opacity = 0.22 + blueprintLevel * 0.68 - explodeLevel * 0.14;
      braceMat.color.setHex(isDark ? 0x38bdf8 : 0x1b45b8);

      // AI Neural Core pulses & expands in Neural mode
      const coreScale = 1 + neuralLevel * 0.55 + Math.sin(elapsed * 2.2) * 0.04;
      neuralGroup.scale.setScalar(coreScale);
      neuralGroup.rotation.y = -elapsed * (0.45 + neuralLevel * 0.65);
      neuralGroup.rotation.z = elapsed * 0.22;
      coreSolidMat.emissiveIntensity = 0.65 + neuralLevel * 1.15 + Math.sin(elapsed * 2.5) * 0.18;
      synapseMat.opacity = 0.22 + neuralLevel * 0.62;
      nodesMat.opacity = 0.65 + neuralLevel * 0.35;
      coreLight.intensity = 2.4 + neuralLevel * 2.8;

      // Orbital datum rings
      ring1.rotation.z += dt * (0.18 + neuralLevel * 0.45);
      ring2.rotation.z -= dt * (0.14 + blueprintLevel * 0.35);
      ring1Mat.opacity = isDark ? 0.34 + blueprintLevel * 0.3 : 0.42;
      ring2Mat.opacity = isDark ? 0.26 + neuralLevel * 0.32 : 0.35;

      // Ambient spatial dust parallax
      dustField.rotation.y = elapsed * 0.03 + pointerX * 0.1;
      dustField.rotation.x = pointerY * 0.06;
      dustMat.opacity = isDark ? 0.52 : 0.32;
      dustMat.color.setHex(isDark ? 0x60a5fa : 0x1b45b8);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [ariaLabel]);

  if (webglFailed) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        className="flex h-full w-full items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--bg-elevated)]"
      >
        <div className="h-44 w-44 animate-spin rounded-full border border-dashed border-[var(--accent)]/60" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
};
