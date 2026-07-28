import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = ref.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100,
    );
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Wireframe icosahedron core
    const geo = new THREE.IcosahedronGeometry(1.8, 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x0a1f44,
      transparent: true,
      opacity: 0.6,
    });
    const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), innerMat);
    scene.add(inner);

    // Particles
    const pCount = 900;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf8fafc,
      size: 0.025,
      transparent: true,
      opacity: 0.75,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // Rings
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.006, 16, 200),
      new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.7 }),
    );
    ring.rotation.x = Math.PI / 2.2;
    scene.add(ring);

    const mouse = { x: 0, y: 0 };
    const onMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMove);

    let frame = 0;
    let raf = 0;
    const animate = () => {
      frame += 0.005;
      mesh.rotation.x += 0.002;
      mesh.rotation.y += 0.003;
      inner.rotation.x -= 0.001;
      inner.rotation.y -= 0.002;
      points.rotation.y += 0.0006;
      ring.rotation.z += 0.002;
      camera.position.x += (mouse.x * 0.6 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={ref} className="absolute inset-0 -z-0" aria-hidden />;
}
