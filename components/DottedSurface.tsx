"use client";

import type React from "react";
import { useEffect, useRef } from "react";
import * as THREE from "three";

type DottedSurfaceProps = Omit<React.ComponentProps<"div">, "ref"> & {
  /** Phase increment per frame — lower is slower (default: 0.019125). */
  speed?: number;
};

/**
 * Animated dotted wave surface (Three.js). Adapted for this codebase:
 * - sizes to its container (not the window) so it can be scoped to a section
 * - light-only ink dots (no next-themes), plain template-literal classNames
 * - mouse-reactive: parallax camera tilt + a ripple that lifts dots under the cursor
 * - pauses to a single frame when prefers-reduced-motion is set
 */
export function DottedSurface({ className, speed = 0.019125, ...props }: DottedSurfaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const SEPARATION = 150;
    const AMOUNTX = 40;
    const AMOUNTY = 60;
    const RIPPLE_AMP = 120; // peak lift under the cursor
    const RIPPLE_SIGMA = 320; // ripple spread (~2 cells)
    const CAM_Y = 520; // camera height
    const CAM_Z = 2300; // camera distance — higher = zoomed further out
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xffffff, 2000, 10000);

    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 10000);
    camera.position.set(0, CAM_Y, CAM_Z);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0xffffff, 0);
    container.appendChild(renderer.domElement);

    const positions: number[] = [];
    const geometry = new THREE.BufferGeometry();
    for (let ix = 0; ix < AMOUNTX; ix++) {
      for (let iy = 0; iy < AMOUNTY; iy++) {
        positions.push(
          ix * SEPARATION - (AMOUNTX * SEPARATION) / 2,
          0,
          iy * SEPARATION - (AMOUNTY * SEPARATION) / 2,
        );
      }
    }
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3),
    );

    const material = new THREE.PointsMaterial({
      color: 0x14171f, // brand ink
      size: 8,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // Pull dot + fog colors from the live theme tokens so they flip with
    // light/dark, and re-apply whenever the `dark` class on <html> changes.
    const applyTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      const ink = styles.getPropertyValue("--color-ink").trim() || "#14171f";
      const paper = styles.getPropertyValue("--color-paper").trim() || "#ffffff";
      material.color.set(ink);
      (scene.fog as THREE.Fog).color.set(paper);
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    // --- pointer state ---
    const ndc = new THREE.Vector2(0, 0); // pointer in normalized device coords
    let active = 0; // eased 0..1 presence of the pointer over the hero
    let targetActive = 0;
    const raycaster = new THREE.Raycaster();
    const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); // y = 0
    const ripple = new THREE.Vector3(1e9, 0, 1e9); // current ripple center (far away by default)

    const onPointerMove = (e: MouseEvent) => {
      const r = container.getBoundingClientRect();
      const inside =
        e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      targetActive = inside ? 1 : 0;
      ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const onPointerLeave = () => {
      targetActive = 0;
    };
    if (!reduce) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
      window.addEventListener("mouseleave", onPointerLeave);
      window.addEventListener("blur", onPointerLeave);
    }

    let count = 0;
    let animationId = 0;

    const renderFrame = () => {
      // ease pointer presence
      active += (targetActive - active) * 0.06;

      // parallax: lerp camera toward pointer-driven target, then recenter view
      const tx = ndc.x * 220 * active;
      const ty = CAM_Y + ndc.y * 120 * active;
      camera.position.x += (tx - camera.position.x) * 0.05;
      camera.position.y += (ty - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      // project pointer onto the y=0 plane for the ripple center
      if (active > 0.001) {
        raycaster.setFromCamera(ndc, camera);
        raycaster.ray.intersectPlane(groundPlane, ripple);
      }

      const arr = geometry.attributes.position.array as Float32Array;
      const twoSigmaSq = 2 * RIPPLE_SIGMA * RIPPLE_SIGMA;
      let i = 0;
      for (let ix = 0; ix < AMOUNTX; ix++) {
        for (let iy = 0; iy < AMOUNTY; iy++) {
          const idx = i * 3;
          let y =
            Math.sin((ix + count) * 0.3) * 50 + Math.sin((iy + count) * 0.5) * 50;
          if (active > 0.001) {
            const dx = arr[idx] - ripple.x;
            const dz = arr[idx + 2] - ripple.z;
            y += active * RIPPLE_AMP * Math.exp(-(dx * dx + dz * dz) / twoSigmaSq);
          }
          arr[idx + 1] = y;
          i++;
        }
      }
      geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
      count += speed;
    };

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      renderFrame();
    };

    if (reduce) renderFrame();
    else animate();

    const handleResize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      ro.disconnect();
      themeObserver.disconnect();
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [speed]);

  return (
    <div
      ref={containerRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
      {...props}
    />
  );
}
