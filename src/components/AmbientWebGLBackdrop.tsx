import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AmbientWebGLBackdropProps {
  theme: 'dark' | 'light';
}

/**
 * Full-bleed seamless Three.js WebGL 3D atmospheric wave & constellation backdrop.
 * Flows smoothly behind the Hero Portrait and typography with zero boxed edges.
 */
export const AmbientWebGLBackdrop: React.FC<AmbientWebGLBackdropProps> = ({
  theme,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    THREE.ColorManagement.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;
    renderer.setSize(width, height);

    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.2);
    camera.lookAt(0, -0.35, 0);

    // 1. Flowing Architectural Terrain Wireframe Wave (Civil Engineering Topography × AI)
    const segX = 48;
    const segZ = 34;
    const planeGeo = new THREE.PlaneGeometry(18, 12, segX, segZ);
    planeGeo.rotateX(-Math.PI / 2);

    const basePositions = new Float32Array(
      (planeGeo.attributes.position.array as Float32Array).length
    );
    basePositions.set(planeGeo.attributes.position.array as Float32Array);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const terrainMesh = new THREE.Mesh(planeGeo, wireMat);
    terrainMesh.position.set(0, -1.75, -1.8);
    scene.add(terrainMesh);

    // 2. Luminous Floating Node Points riding the 3D terrain peaks
    const pointsMat = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.048,
      transparent: true,
      opacity: 0.58,
      sizeAttenuation: true,
    });
    const terrainPoints = new THREE.Points(planeGeo, pointsMat);
    terrainPoints.position.copy(terrainMesh.position);
    scene.add(terrainPoints);

    // 3. Subtle Ambient Deep-Space Stars / Blueprint Dust
    const starCount = 180;
    const starCoords = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starCoords[i * 3] = (Math.random() - 0.5) * 18;
      starCoords[i * 3 + 1] = Math.random() * 7 - 1.5;
      starCoords[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starCoords, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x93c5fd,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      pointerY = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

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

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;

      const t = reducedMotion ? 0.5 : clock.getElapsedTime() * 0.65;
      const isDark = themeRef.current === 'dark';

      // Animate smooth undulating 3D topography wave
      const posAttr = planeGeo.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < arr.length; i += 3) {
        const bx = basePositions[i];
        const bz = basePositions[i + 2];
        const wave =
          Math.sin(bx * 0.48 + t) * 0.34 +
          Math.cos(bz * 0.52 + t * 0.85) * 0.28 +
          Math.sin((bx + bz) * 0.28 - t * 0.5) * 0.16;
        arr[i + 1] = wave;
      }
      posAttr.needsUpdate = true;

      // Subtle camera parallax following pointer
      camera.position.x += (pointerX * 0.55 - camera.position.x) * 0.04;
      camera.position.y += (1.35 - pointerY * 0.25 - camera.position.y) * 0.04;
      camera.lookAt(0, -0.45, -1);

      stars.rotation.y = t * 0.04;

      // Adapt material palette smoothly to Dark / Light theme
      wireMat.color.setHex(isDark ? 0x3b82f6 : 0x1d4ed8);
      wireMat.opacity = isDark ? 0.15 : 0.11;
      pointsMat.color.setHex(isDark ? 0x60a5fa : 0x1e40af);
      pointsMat.opacity = isDark ? 0.52 : 0.34;
      starMat.opacity = isDark ? 0.42 : 0.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      planeGeo.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
};
