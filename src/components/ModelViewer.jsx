import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

function Model({ path }) {
  const { scene } = useGLTF(path);
  return <primitive object={scene} />;
}

export default function ModelViewer({ modelPath }) {
  return (
    <Canvas camera={{ position: [0, 5, 3], fov: 90 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 5, 2]} intensity={1} />
      <Model path={modelPath} />
      <OrbitControls />
    </Canvas>
  );
}
