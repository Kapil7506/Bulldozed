// frontend/src/components/Product3D.jsx
import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Stage, Center } from "@react-three/drei";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
import { Suspense, useMemo } from "react";
import * as THREE from "three";

function OBJModel({ url }) {
  const obj = useLoader(OBJLoader, url);

  const cloned = useMemo(() => {
    const clone = obj.clone(true);
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
        child.material = new THREE.MeshStandardMaterial({
          color: "#0087ce",
          metalness: 0.5,
          roughness: 0.4,
        });
      }
    });
    return clone;
  }, [obj]);

  return (
    <Center>
      <primitive object={cloned} scale={0.5} />  {/* try 0.1, 1, 5, 10 */}
    </Center>
  );
}

export default function Product3D({ modelUrl }) {
  if (!modelUrl) return null;

  return (
    <div className="aspect-square bg-white border-2 border-brand-black rounded-sm overflow-hidden">
      <Canvas shadows camera={{ position: [0, 1.5, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 8, 4]} intensity={1.5} castShadow />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.6} contactShadow>
            <OBJModel url={modelUrl} />
          </Stage>
        </Suspense>
        <OrbitControls autoRotate autoRotateSpeed={1} enablePan={false} />
      </Canvas>
    </div>
  );
}