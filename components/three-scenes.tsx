"use client";

import { Component, Suspense, useMemo, useRef, type ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html, OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";

type SceneProps = { active: boolean; compact: boolean };

function Orbits({ compact }: { compact: boolean }) {
  return (
    <group rotation={[.45, 0, -.3]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.03, .006, 4, compact ? 64 : 100]} />
        <meshBasicMaterial color="#818cf8" transparent opacity={.43} />
      </mesh>
      <mesh rotation={[.4, .65, .25]}>
        <torusGeometry args={[2.25, .004, 4, compact ? 64 : 100]} />
        <meshBasicMaterial color="#67e8f9" transparent opacity={.22} />
      </mesh>
      {[0, 2.2, 4.5].map((angle) => (
        <mesh key={angle} position={[Math.cos(angle) * 2.03, 0, Math.sin(angle) * 2.03]}>
          <sphereGeometry args={[.027, 8, 8]} />
          <meshBasicMaterial color="#c7d2fe" />
        </mesh>
      ))}
    </group>
  );
}

export function HeroCanvas({ active, compact }: SceneProps) {
  return (
    <Canvas dpr={[1, 1.5]} frameloop={active ? "always" : "demand"} camera={{ position: [0, .3, compact ? 7 : 6.3], fov: 44 }} gl={{ alpha: true, antialias: !compact, powerPreference: "low-power" }} style={{ width: "100%", height: "100%" }}>
      <ambientLight intensity={.65} />
      <directionalLight position={[3, 4, 5]} color="#a5b4fc" intensity={3} />
      <pointLight position={[-3, -1, 2]} color="#7c3aed" intensity={12} />
      <pointLight position={[1, 3, -3]} color="#22d3ee" intensity={7} />
      <Float speed={active ? 1.1 : 0} rotationIntensity={.18} floatIntensity={.28}>
        <group rotation={[.3, .4, .1]}>
          <mesh>
            <icosahedronGeometry args={[1.31, 0]} />
            <meshStandardMaterial color="#253687" metalness={.65} roughness={.31} flatShading />
          </mesh>
          <mesh scale={1.012}>
            <icosahedronGeometry args={[1.31, compact ? 0 : 1]} />
            <meshBasicMaterial color="#a5b4fc" wireframe transparent opacity={.62} />
          </mesh>
          <mesh rotation={[0, .3, 0]}>
            <icosahedronGeometry args={[1.56, 0]} />
            <meshBasicMaterial color="#818cf8" wireframe transparent opacity={.19} />
          </mesh>
        </group>
        <Orbits compact={compact} />
      </Float>
      <OrbitControls enableZoom={false} enablePan={false} enableRotate={!compact} autoRotate={active} autoRotateSpeed={.35} enableDamping minPolarAngle={Math.PI * .3} maxPolarAngle={Math.PI * .7} />
    </Canvas>
  );
}

function CenterLabel() {
  return <Html center style={{ pointerEvents: "none", color: "#c7d2fe", fontSize: 11, letterSpacing: ".15em", fontFamily: "monospace", whiteSpace: "nowrap" }} zIndexRange={[1, 0]}>BUILD / SHIP</Html>;
}

// Drei Text loads its font asynchronously. Keep a local fallback if that request fails.
class FontBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <CenterLabel /> : this.props.children; }
}

function SkillCloud({ active, compact, tags }: SceneProps & { tags: string[] }) {
  const group = useRef<THREE.Group>(null);
  const points = useMemo(() => tags.map((_, index) => {
    const y = 1 - ((index + .5) / tags.length) * 2;
    const radius = Math.sqrt(1 - y * y);
    const angle = index * Math.PI * (3 - Math.sqrt(5));
    return new THREE.Vector3(Math.cos(angle) * radius * 2.05, y * 1.35, Math.sin(angle) * radius * 1.2);
  }), [tags]);
  useFrame((_, delta) => {
    if (active && group.current) group.current.rotation.y += Math.min(delta, .05) * .085;
  });
  return (
    <>
      <group ref={group}>
        {points.map((point, index) => (
          <group key={`${tags[index]}-${index}`} position={point}>
            <mesh>
              <sphereGeometry args={[.022, 6, 6]} />
              <meshBasicMaterial color="#818cf8" />
            </mesh>
            <Html center zIndexRange={[10, 2]} style={{ pointerEvents: "none", userSelect: "none" }}>
              <span style={{ display: "block", whiteSpace: "nowrap", border: "1px solid rgba(129,140,248,.35)", borderRadius: 999, background: "rgba(12,18,38,.94)", padding: compact ? "7px 10px" : "9px 13px", fontFamily: "var(--font-mono, monospace)", fontSize: compact ? 10 : 12, color: index % 3 === 0 ? "#a5f3fc" : "#c7d2fe", boxShadow: "0 4px 18px rgba(2,6,23,.35)" }}>{tags[index]}</span>
            </Html>
          </group>
        ))}
        <mesh rotation={[Math.PI / 2, .15, 0]}>
          <torusGeometry args={[1.65, .006, 4, compact ? 48 : 80]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={.32} />
        </mesh>
      </group>
      <mesh rotation={[.4, .2, .2]}>
        <icosahedronGeometry args={[.54, 0]} />
        <meshBasicMaterial color="#6366f1" wireframe transparent opacity={.23} />
      </mesh>
      <FontBoundary>
        <Suspense fallback={<CenterLabel />}>
          <Text position={[0, 0, .6]} fontSize={.115} color="#a5b4fc" anchorX="center" anchorY="middle" letterSpacing={.13}>BUILD / SHIP</Text>
        </Suspense>
      </FontBoundary>
    </>
  );
}

export function SkillsCanvas({ active, compact, tags }: SceneProps & { tags: string[] }) {
  return (
    <Canvas dpr={[1, 1.5]} frameloop={active ? "always" : "demand"} camera={{ position: [0, 0, compact ? 8.1 : 7.3], fov: 43 }} gl={{ alpha: true, antialias: !compact, powerPreference: "low-power" }} style={{ width: "100%", height: "100%", pointerEvents: "none" }}>
      <SkillCloud active={active} compact={compact} tags={tags} />
    </Canvas>
  );
}
