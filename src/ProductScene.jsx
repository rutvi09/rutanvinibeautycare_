import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function FloatingProduct() {
  const group = useRef();
  const lid = useRef();
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(clock.elapsedTime * 0.35) * 0.2 - 0.25;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.65) * 0.08;
    if (lid.current) lid.current.rotation.z = Math.sin(clock.elapsedTime * 0.4) * 0.08;
  });
  return (
    <group ref={group} rotation={[0.08, -0.3, -0.12]}>
      <mesh position={[0, -0.12, 0]}>
        <cylinderGeometry args={[0.42, 0.48, 1.15, 48]} />
        <meshPhysicalMaterial color="#a46d59" metalness={0.58} roughness={0.22} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, -0.12, 0.02]}>
        <cylinderGeometry args={[0.425, 0.485, 1.02, 48]} />
        <meshPhysicalMaterial color="#d5aa8b" metalness={0.26} roughness={0.3} />
      </mesh>
      <mesh ref={lid} position={[0, 0.56, 0]}>
        <cylinderGeometry args={[0.42, 0.43, 0.23, 48]} />
        <meshPhysicalMaterial color="#6e4337" metalness={0.68} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.09, 0.45]}>
        <boxGeometry args={[0.48, 0.16, 0.025]} />
        <meshStandardMaterial color="#f0ddca" metalness={0.24} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.09, 0.47]}>
        <boxGeometry args={[0.28, 0.035, 0.012]} />
        <meshStandardMaterial color="#704c3d" roughness={0.5} />
      </mesh>
    </group>
  );
}

export default function ProductScene() {
  return (
    <Canvas camera={{ position: [0, 0, 3.2], fov: 36 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <ambientLight intensity={1.7} />
      <directionalLight position={[3, 4, 5]} intensity={3.2} color="#fff4e8" />
      <pointLight position={[-3, 1, 2]} intensity={1.5} color="#dca88e" />
      <FloatingProduct />
    </Canvas>
  );
}
