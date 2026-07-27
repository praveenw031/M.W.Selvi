'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Subcomponent to animate custom particle wave and reaction to cursor
const InteractiveBackground = () => {
  const groupRef = useRef(null);
  const waveGeometryRef = useRef(null);
  const wavePointsRef = useRef(null);

  // Generate initial grid coordinate positions for the wave
  const count = 25;
  const spacing = 0.55;
  const initialPositions = React.useMemo(() => {
    const pos = new Float32Array(count * count * 3);
    let index = 0;
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < count; j++) {
        const x = (i - count / 2) * spacing;
        const z = (j - count / 2) * spacing;
        pos[index] = x;     // X
        pos[index + 1] = 0; // Y (height, updated dynamically)
        pos[index + 2] = z; // Z
        index += 3;
      }
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const group = groupRef.current;
    const waveGeom = waveGeometryRef.current;
    
    if (group) {
      // 1. Mouse Parallax (LERP rotation based on client cursor position)
      const targetRotX = (state.mouse.y * -0.15) - 0.25; // slight tilted angle down
      const targetRotY = state.mouse.x * 0.2;
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, 0.05);
      group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, 0.05);
      
      // Gentle constant rotation
      group.rotation.z += 0.0006;
    }

    if (waveGeom) {
      // 2. Wave Math (Height calculations using Sine/Cosine coordinates)
      const positions = waveGeom.attributes.position.array;
      let index = 0;
      for (let i = 0; i < count; i++) {
        for (let j = 0; j < count; j++) {
          const x = (i - count / 2) * spacing;
          const z = (j - count / 2) * spacing;
          const dist = Math.sqrt(x * x + z * z);
          
          // Generate wave height based on radial distance and elapsed time
          const y = Math.sin(dist * 0.7 - time * 0.7) * Math.cos(dist * 0.45 - time * 0.5) * 0.45;
          
          // Index + 1 updates the Y coordinate
          positions[index + 1] = y;
          index += 3;
        }
      }
      waveGeom.attributes.position.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.8, -4]}>
      {/* 1. Particle Grid Wave */}
      <points ref={wavePointsRef}>
        <bufferGeometry ref={waveGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#2D8CFF"
          size={0.065}
          sizeAttenuation={true}
          transparent={true}
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 2. Soft Glowing Tech Grid underneath the wave */}
      <gridHelper 
        args={[16, 16, '#0C4C90', '#081C3A']} 
        position={[0, -0.6, 0]} 
        opacity={0.18} 
        transparent 
      />

      {/* 3. Floating Light Circles (Simulated Glow circles) */}
      <mesh position={[-4, 1, -1]}>
        <sphereGeometry args={[1.5, 16, 16]} />
        <meshBasicMaterial color="#0C4C90" transparent opacity={0.08} blending={THREE.AdditiveBlending} />
      </mesh>

      <mesh position={[4, -1, -2]}>
        <sphereGeometry args={[2.2, 16, 16]} />
        <meshBasicMaterial color="#2D8CFF" transparent opacity={0.04} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

export default function FooterScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Elegant background gradient fallback during SSR loading
    return <div style={{ width: '100%', height: '100%', background: '#081C3A' }} />;
  }

  return (
    <div className="footer-canvas-container" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]} // Restrict DPR for solid 60 FPS performance on high-res displays
      >
        <ambientLight intensity={0.8} />
        
        {/* Soft Point lights to illuminate scene objects */}
        <pointLight position={[3, 4, 2]} intensity={1.5} color="#66B2FF" />
        <pointLight position={[-3, -3, 1]} intensity={0.8} color="#0C4C90" />
        
        {/* 1. Interactive Wave & Grid Elements */}
        <InteractiveBackground />

        {/* 2. Floating Star/Sparkle Particles using Drei */}
        <Sparkles 
          count={120} 
          scale={[15, 6, 10]} 
          size={1.5} 
          speed={0.15} 
          color="#66B2FF" 
          opacity={0.4} 
        />
        
        <Sparkles 
          count={60} 
          scale={[12, 8, 8]} 
          size={2.5} 
          speed={0.25} 
          color="#FFFFFF" 
          opacity={0.3} 
        />
      </Canvas>
    </div>
  );
}
