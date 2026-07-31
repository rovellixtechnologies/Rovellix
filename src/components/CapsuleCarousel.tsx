import * as React from "react";
import * as THREE from "three";
import { academyCourses } from "@/lib/academy";

export function CapsuleCarousel() {
  const mountRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-4, 4, 2, -2, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.pointerEvents = "none";
    mount.appendChild(renderer.domElement);

    const circuit = new THREE.Group();
    scene.add(circuit);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const pulses: Array<{
      mesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
      path: THREE.Vector3[];
      progress: number;
      speed: number;
    }> = [];
    const pointer = new THREE.Vector2(0, 0);
    const pointerTarget = new THREE.Vector2(0, 0);

    const glowGeometry = new THREE.CircleGeometry(0.75, 48);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      opacity: 0.16,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    materials.push(glowMaterial);
    const pointerGlow = new THREE.Mesh(glowGeometry, glowMaterial);
    pointerGlow.position.z = 0.02;
    circuit.add(pointerGlow);

    const setCameraSize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      const aspect = width / height;
      camera.left = -2.25 * aspect;
      camera.right = 2.25 * aspect;
      camera.top = 2.25;
      camera.bottom = -2.25;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const disposeCircuit = () => {
      while (circuit.children.length > 1) {
        const child = circuit.children[1];
        circuit.remove(child);
      }
      geometries.splice(0).forEach((geometry) => geometry.dispose());
      materials.splice(1).forEach((material) => material.dispose());
      pulses.splice(0);
    };

    const addLine = (points: THREE.Vector3[], color: number, opacity: number, width = 1) => {
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color,
        opacity,
        transparent: true,
        linewidth: width,
        blending: THREE.AdditiveBlending,
      });
      geometries.push(geometry);
      materials.push(material);
      const line = new THREE.Line(geometry, material);
      circuit.add(line);
      return line;
    };

    const addNode = (point: THREE.Vector3, radius: number, opacity: number) => {
      const geometry = new THREE.CircleGeometry(radius, 18);
      const material = new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        opacity,
        transparent: true,
        blending: THREE.AdditiveBlending,
      });
      geometries.push(geometry);
      materials.push(material);
      const node = new THREE.Mesh(geometry, material);
      node.position.copy(point);
      circuit.add(node);
    };

    const buildCircuit = () => {
      disposeCircuit();
      const left = camera.left - 1;
      const right = camera.right + 1;
      const laneCount = 7;
      const yStart = -1.45;
      const yStep = 0.48;
      const pulseGeometry = new THREE.SphereGeometry(0.045, 16, 10);
      geometries.push(pulseGeometry);

      for (let lane = 0; lane < laneCount; lane += 1) {
        const baseY = yStart + lane * yStep;
        const path: THREE.Vector3[] = [new THREE.Vector3(left, baseY, 0)];
        const segmentCount = 9;

        for (let i = 1; i <= segmentCount; i += 1) {
          const x = left + ((right - left) / segmentCount) * i;
          const shift = (((lane + i) % 3) - 1) * 0.18;
          const previous = path[path.length - 1];
          if (i % 2 === 0) {
            path.push(new THREE.Vector3(previous.x + 0.42, baseY + shift, 0));
          }
          path.push(new THREE.Vector3(x, baseY + shift, 0));
        }

        addLine(path, lane % 2 === 0 ? 0x2563eb : 0x0ea5e9, 0.25);
        addLine(path, 0x93c5fd, 0.08);

        path.forEach((point, index) => {
          if (index % 3 === 1) addNode(point, 0.04, 0.32);
        });

        const pulseMaterial = new THREE.MeshBasicMaterial({
          color: lane % 2 === 0 ? 0x7dd3fc : 0x60a5fa,
          opacity: 0.95,
          transparent: true,
          blending: THREE.AdditiveBlending,
        });
        materials.push(pulseMaterial);
        const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
        circuit.add(pulse);
        pulses.push({
          mesh: pulse,
          path,
          progress: lane / laneCount,
          speed: 0.0015 + lane * 0.00018,
        });
      }
    };

    const placePulse = (pulse: (typeof pulses)[number]) => {
      const total = pulse.path.length - 1;
      const scaled = pulse.progress * total;
      const index = Math.min(Math.floor(scaled), total - 1);
      const local = scaled - index;
      pulse.mesh.position.lerpVectors(pulse.path[index], pulse.path[index + 1], local);
    };

    setCameraSize();
    buildCircuit();

    let raf = 0;
    const animate = () => {
      pointer.lerp(pointerTarget, 0.08);
      pointerGlow.position.x = pointer.x;
      pointerGlow.position.y = pointer.y;
      pointerGlow.scale.setScalar(1 + Math.sin(performance.now() * 0.003) * 0.12);

      pulses.forEach((pulse) => {
        pulse.progress = (pulse.progress + pulse.speed) % 1;
        placePulse(pulse);
        pulse.mesh.scale.setScalar(1 + Math.sin(pulse.progress * Math.PI * 2 + 0.8) * 0.22);
      });

      circuit.position.x = Math.sin(performance.now() * 0.00035) * 0.08;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      setCameraSize();
      buildCircuit();
    };
    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      if (event.clientY < rect.top - 48 || event.clientY > rect.bottom + 48) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointerTarget.set(
        THREE.MathUtils.lerp(camera.left, camera.right, (x + 1) / 2),
        THREE.MathUtils.lerp(camera.bottom, camera.top, (y + 1) / 2),
      );
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      renderer.dispose();
      disposeCircuit();
      glowGeometry.dispose();
      glowMaterial.dispose();
      if (mount && renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative max-w-none px-0"
      style={{ width: "100vw", left: "50%", marginLeft: "-50vw" }}
    >
      <div
        ref={mountRef}
        className="absolute inset-0 -z-10 h-32 w-full overflow-hidden rounded-2xl opacity-90"
      />

      <div className="capsule-carousel relative overflow-hidden">
        <div className="capsule-inner">
          <div className="capsule-track">
            {academyCourses.map((c) => (
              <div key={c.slug} className="capsule-item">
                <div className="capsule-title">{c.title}</div>
              </div>
            ))}
          </div>
          <div aria-hidden className="capsule-track">
            {academyCourses.map((c) => (
              <div key={`dup-${c.slug}`} className="capsule-item">
                <div className="capsule-title">{c.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
