import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

function RotatingBox() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.01;
  });
  return (
    <mesh ref={meshRef} position={[-3, 1.5, 0]}>
      <boxGeometry args={[0.8, 0.8, 0.8]} />
      <meshStandardMaterial color="#AA367C" metalness={0.8} roughness={0.1} />
    </mesh>
  );
}

function RotatingSphere() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.y += 0.005;
  });
  return (
    <mesh ref={meshRef} position={[0, 1, 0]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#4A2FBD" metalness={0.9} roughness={0.05} />
    </mesh>
  );
}

function RotatingTorus() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.005;
    meshRef.current.rotation.z += 0.01;
  });
  return (
    <mesh ref={meshRef} position={[3, 1.5, 0]}>
      <torusGeometry args={[0.8, 0.3, 32, 100]} />
      <meshStandardMaterial color="#AA367C" metalness={0.7} roughness={0.2} />
    </mesh>
  );
}

function RotatingCone() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.008;
    meshRef.current.rotation.y += 0.005;
  });
  return (
    <mesh ref={meshRef} position={[-1.5, -1, 0]}>
      <coneGeometry args={[0.7, 1.5, 32]} />
      <meshStandardMaterial color="#7C3AED" metalness={0.75} roughness={0.15} />
    </mesh>
  );
}

function RotatingCylinder() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.z += 0.01;
  });
  return (
    <mesh ref={meshRef} position={[1.5, -1, 0]}>
      <cylinderGeometry args={[0.5, 0.5, 1.5, 32]} />
      <meshStandardMaterial color="#EC4899" metalness={0.65} roughness={0.25} />
    </mesh>
  );
}

function RotatingOctahedron() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.012;
    meshRef.current.rotation.y += 0.012;
    meshRef.current.rotation.z += 0.008;
  });
  return (
    <mesh ref={meshRef} position={[0, -1.5, 0]}>
      <octahedronGeometry args={[0.8]} />
      <meshStandardMaterial color="#4A2FBD" metalness={0.85} roughness={0.12} />
    </mesh>
  );
}

function RotatingTetrahedron() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.015;
  });
  return (
    <mesh ref={meshRef} position={[-2.5, 0, 1]}>
      <tetrahedronGeometry args={[0.7]} />
      <meshStandardMaterial color="#F59E0B" metalness={0.7} roughness={0.2} />
    </mesh>
  );
}

function FloatingDodecahedron() {
  const meshRef = useRef();
  useFrame(() => {
    meshRef.current.rotation.x += 0.007;
    meshRef.current.rotation.y += 0.01;
    meshRef.current.position.y += Math.sin(Date.now() * 0.001) * 0.01;
  });
  return (
    <mesh ref={meshRef} position={[2.5, 0, 1]}>
      <dodecahedronGeometry args={[0.7]} />
      <meshStandardMaterial color="#06B6D4" metalness={0.8} roughness={0.15} />
    </mesh>
  );
}

export default function ThreeObject() {
  return (
    <Canvas style={{ width: "100%", height: 500 }} gl={{ antialias: true }}>
      <color attach="background" args={["#121212"]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[8, 8, 5]} intensity={1.2} />
      <pointLight position={[-5, 5, 5]} intensity={0.8} color="#AA367C" />
      <pointLight position={[5, -5, 5]} intensity={0.8} color="#4A2FBD" />
      <pointLight position={[0, 0, 8]} intensity={0.6} color="#7C3AED" />
      
      <RotatingBox />
      <RotatingSphere />
      <RotatingTorus />
      <RotatingCone />
      <RotatingCylinder />
      <RotatingOctahedron />
      <RotatingTetrahedron />
      <FloatingDodecahedron />
      
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
    </Canvas>
  );
}
