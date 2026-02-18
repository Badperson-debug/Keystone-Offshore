import { useRef, useMemo, useState, useEffect, Component, lazy, Suspense, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const Canvas = lazy(() => import("@react-three/fiber").then(mod => ({ default: mod.Canvas })));

class WebGLErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function Ocean() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(40, 40, 128, 128);
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const time = clock.getElapsedTime();
    const positions = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const wave1 = Math.sin(x * 0.3 + time * 0.5) * 0.15;
      const wave2 = Math.sin(y * 0.4 + time * 0.3) * 0.1;
      const wave3 = Math.sin((x + y) * 0.2 + time * 0.7) * 0.08;
      positions.setZ(i, wave1 + wave2 + wave3);
    }
    positions.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.3, 0, 0]} position={[0, -2, 0]} geometry={geometry}>
      <meshStandardMaterial
        color="#0a4a7a"
        metalness={0.3}
        roughness={0.6}
        transparent
        opacity={0.85}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FloatingPlatform() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const time = clock.getElapsedTime();
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.08;
    groupRef.current.rotation.x = Math.sin(time * 0.3) * 0.01;
    groupRef.current.rotation.z = Math.cos(time * 0.4) * 0.01;
  });

  return (
    <group ref={groupRef} position={[0, -0.5, -2]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3, 0.3, 1.2]} />
        <meshStandardMaterial color="#2a3a4a" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.8, 0.6, 0]}>
        <boxGeometry args={[0.15, 1.0, 0.15]} />
        <meshStandardMaterial color="#3a4a5a" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.5, 0.4, 0]}>
        <boxGeometry args={[0.8, 0.4, 0.6]} />
        <meshStandardMaterial color="#354555" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0.8, 1.2, 0]}>
        <boxGeometry args={[0.06, 0.3, 0.06]} />
        <meshStandardMaterial color="#5a6a7a" metalness={0.9} roughness={0.1} />
      </mesh>
      <pointLight position={[0.8, 1.4, 0]} color="#ffaa44" intensity={0.5} distance={3} />
      <pointLight position={[-0.5, 0.8, 0.3]} color="#44aaff" intensity={0.3} distance={2} />
    </group>
  );
}

function Particles() {
  const count = 200;
  const meshRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = Math.random() * 8 - 2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return pos;
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#66ccff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

function HeroFallback() {
  return (
    <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0a1e3d] via-[#0a4a7a]/30 to-[#040c18]">
      <div className="absolute inset-0 opacity-20" style={{
        backgroundImage: "radial-gradient(circle at 30% 50%, #0a4a7a 0%, transparent 50%), radial-gradient(circle at 70% 30%, #1a5a8a 0%, transparent 40%)"
      }} />
    </div>
  );
}

function WebGLCheck({ children }: { children: ReactNode }) {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setSupported(!!gl);
    } catch {
      setSupported(false);
    }
  }, []);

  if (supported === null) return <HeroFallback />;
  if (!supported) return <HeroFallback />;
  return <>{children}</>;
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <WebGLErrorBoundary fallback={<HeroFallback />}>
        <WebGLCheck>
          <Suspense fallback={<HeroFallback />}>
            <Canvas
              camera={{ position: [0, 1, 6], fov: 60 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: "transparent" }}
              onCreated={() => {}}
            >
              <fog attach="fog" args={["#040c18", 5, 25]} />
              <ambientLight intensity={0.3} />
              <directionalLight position={[5, 5, 5]} intensity={0.5} color="#aaddff" />
              <directionalLight position={[-3, 3, -3]} intensity={0.2} color="#ffaa66" />
              <Ocean />
              <FloatingPlatform />
              <Particles />
            </Canvas>
          </Suspense>
        </WebGLCheck>
      </WebGLErrorBoundary>
    </div>
  );
}
