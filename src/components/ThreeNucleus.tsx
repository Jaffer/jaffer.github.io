import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeNucleus() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get current dimensions
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 10;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Light
    const pointLight = new THREE.PointLight(0x00f2ff, 2.5, 50);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);

    // Geometry & Materials
    const geometry = new THREE.IcosahedronGeometry(3.5, 12);
    const material = new THREE.MeshPhongMaterial({
      color: 0x00f2ff,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });

    const coreGeometry = new THREE.IcosahedronGeometry(2.8, 8);
    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      emissive: 0x7000ff,
      emissiveIntensity: 0.45,
      flatShading: true,
    });

    const sphere = new THREE.Mesh(geometry, material);
    const core = new THREE.Mesh(coreGeometry, coreMaterial);

    const group = new THREE.Group();
    group.add(sphere);
    group.add(core);
    scene.add(group);

    // Mouse interactions
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize between -0.5 and 0.5
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smoothly interpolate camera/group target coordinates based on mouse position
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      // Group rotation
      group.rotation.y = elapsedTime * 0.08 + targetX * 1.5;
      group.rotation.x = elapsedTime * 0.04 + targetY * 1.5;

      // Pulse breathing scale of core
      const scale = 1.0 + Math.sin(elapsedTime * 2) * 0.08;
      core.scale.set(scale, scale, scale);

      // Rotate sphere wireframe counter-direction
      sphere.rotation.y = -elapsedTime * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling using ResizeObserver (robust for iframe/containers)
    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      const { width: newWidth, height: newHeight } = entries[0].contentRect;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      
      renderer.setSize(newWidth, newHeight);
    });

    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();

      // Dispose resources
      geometry.dispose();
      material.dispose();
      coreGeometry.dispose();
      coreMaterial.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="threejs-container-ANIMATION_16"
      className="w-full h-full opacity-65 pointer-events-none"
    />
  );
}
