import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line as DreiLine } from '@react-three/drei';
import * as THREE from 'three';

type Node3 = { pos: THREE.Vector3 };

function NeuralConstellation({ mobile }: { mobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });

  const { nodes, edges } = useMemo(() => {
    const count = mobile ? 16 : 26;
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pts.push(
        new THREE.Vector3(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta) * 0.7,
          r * Math.cos(phi) * 0.6,
        ),
      );
    }
    const lines: { a: THREE.Vector3; b: THREE.Vector3 }[] = [];
    pts.forEach((a, i) => {
      pts.slice(i + 1).forEach((b) => {
        if (a.distanceTo(b) < 2.6) lines.push({ a, b });
      });
    });
    return { nodes: pts, edges: lines };
  }, [mobile]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;
    g.rotation.y += delta * 0.08;
    const targetX = mouse.current.y * 0.15;
    const targetY = mouse.current.x * 0.25;
    g.rotation.x += (targetX - g.rotation.x) * 0.04;
    g.userData = g.userData || {};
    g.rotation.z += (targetY * 0.2 - g.rotation.z) * 0.03;
    void state;
  });

  return (
    <group
      ref={groupRef}
      onPointerMove={(e) => {
        mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
      }}
    >
      {nodes.map((n: Node3['pos'], i: number) => (
        <Float key={`n${i}`} speed={1.4} floatIntensity={0.6} rotationIntensity={0.2}>
          <mesh position={n}>
            <sphereGeometry args={[i % 5 === 0 ? 0.11 : 0.06, 16, 16]} />
            <meshBasicMaterial color={i % 3 === 0 ? '#22D3EE' : '#3B82F6'} />
          </mesh>
        </Float>
      ))}
      {edges.map((e, i) => (
        <DreiLine
          key={`e${i}`}
          points={[e.a, e.b]}
          color="#3B82F6"
          transparent
          opacity={0.28}
          lineWidth={1}
        />
      ))}
    </group>
  );
}

export default function HeroScene() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 11], fov: 55 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={paused ? 'never' : 'always'}
      >
        <NeuralConstellation mobile={isMobile} />
      </Canvas>
    </div>
  );
}
