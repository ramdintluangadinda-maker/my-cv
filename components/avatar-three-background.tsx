"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function RotatingIcosahedron() {
  const ref = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 0), []);
  const material = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#9ca3af",
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      }),
    []
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    const m = ref.current;
    if (!m) return;
    m.rotation.x += delta * 0.1;
    m.rotation.y += delta * 0.14;
  });

  return <mesh ref={ref} geometry={geometry} material={material} scale={2.4} />;
}

export default function AvatarThreeBackground() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: false, powerPreference: "low-power", alpha: true }}
      camera={{ position: [0, 0, 4], fov: 50 }}
      performance={{ min: 0.5 }}
      className="pointer-events-none"
    >
      <RotatingIcosahedron />
    </Canvas>
  );
}
