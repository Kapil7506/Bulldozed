import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Center, useGLTF, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";

function BulldozerGLB() {
  const ref = useRef();
  
  // Load the GLB file. (Make sure the path matches exactly!)
  const { scene } = useGLTF("/brand/bulldozed.glb");

  // Floating animation
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.4;
      ref.current.position.y = Math.sin(clock.getElapsedTime()) * 0.08;
    }
  });

  return (
    <group ref={ref}>
      <Center>
        {/* 
          If the model is invisible, try changing scale to 0.1 or 10.
          We removed the custom material so the GLB keeps its original colors!
        */}
        <primitive object={scene} scale={35} />
      </Center>
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="h-full w-full">
      <Canvas
        shadows
        camera={{ position: [0, 2, 9], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        {/* Increased light intensity so colors show up properly */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 8, 4]} intensity={2} castShadow />
        <spotLight position={[-5, 5, -5]} angle={0.4} intensity={1.5} color="#ffffff" />

        <Suspense fallback={null}>
          <BulldozerGLB />
          {/* Environment helps reflect realistic light on the GLB materials */}
          <Environment preset="city" />
        </Suspense>

        <OrbitControls
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.8}
          minDistance={3}
          maxDistance={15}
        />
      </Canvas>
    </div>
  );
}