'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Stars } from '@react-three/drei';
import { gsap } from 'gsap';

export default function HeroScene() {
  const frameRef = useRef(null);
  const imageCardRef = useRef(null);
  const glowRef = useRef(null);
  const motionRef = useRef({ tx: 0, ty: 0, tz: 0, rotateX: 0, rotateY: 0, scale: 1 });

  useEffect(() => {
    const imageCard = imageCardRef.current;
    const glow = glowRef.current;
    if (!imageCard || !glow) return;

    const animate = () => {
      const state = motionRef.current;
      imageCard.style.transform = `perspective(1200px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translate3d(${state.tx}px, ${state.ty}px, ${state.tz}px) scale(${state.scale})`;
      glow.style.transform = `translate3d(${state.tx * 0.35}px, ${state.ty * 0.35}px, 0) scale(${0.9 + state.scale * 0.1})`;
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    const handleMove = (event) => {
      const rect = imageCard.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      const tx = px * 40;
      const ty = py * -35;
      const rotateY = px * 18;
      const rotateX = py * -12;
      const tz = 40;
      const scale = 1.03;

      gsap.to(motionRef.current, {
        duration: 0.95,
        ease: 'power3.out',
        tx,
        ty,
        tz,
        rotateX,
        rotateY,
        scale,
        onUpdate: () => {
          const state = motionRef.current;
          imageCard.style.transform = `perspective(1200px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translate3d(${state.tx}px, ${state.ty}px, ${state.tz}px) scale(${state.scale})`;
          glow.style.transform = `translate3d(${state.tx * 0.35}px, ${state.ty * 0.35}px, 0) scale(${0.95 + state.scale * 0.08})`;
        }
      });
    };

    const handleLeave = () => {
      gsap.to(motionRef.current, {
        duration: 0.95,
        ease: 'power3.out',
        tx: 0,
        ty: 0,
        tz: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        onUpdate: () => {
          const state = motionRef.current;
          imageCard.style.transform = `perspective(1200px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translate3d(${state.tx}px, ${state.ty}px, ${state.tz}px) scale(${state.scale})`;
          glow.style.transform = `translate3d(${state.tx * 0.35}px, ${state.ty * 0.35}px, 0) scale(${0.95 + state.scale * 0.08})`;
        }
      });
    };

    const float = gsap.to(imageCard, {
      y: '+=10',
      duration: 2.4,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    imageCard.addEventListener('pointermove', handleMove);
    imageCard.addEventListener('pointerleave', handleLeave);

    return () => {
      imageCard.removeEventListener('pointermove', handleMove);
      imageCard.removeEventListener('pointerleave', handleLeave);
      float.kill();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      gsap.killTweensOf(motionRef.current);
      gsap.killTweensOf(imageCard);
      gsap.killTweensOf(glow);
    };
  }, []);

  return (
    <div className="hero-scene">
      <div className="hero-canvas-shell" aria-hidden="true">
        {/* <Canvas camera={{ position: [0, 0, 6], fov: 35 }}>
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 4, 4]} intensity={1.2} color="#ffffff" />
          <Stars radius={5.4} depth={24} count={700} factor={4.2} saturation={0} fade speed={0.8} />
          <Sparkles count={90} size={1.6} scale={[3.4, 3.4, 3.4]} position={[0, 0, 0]} speed={0.18} opacity={0.45} />
          <mesh position={[0, -1.1, -1.5]}>
            <ringGeometry args={[1.1, 1.5, 54]} />
            <meshBasicMaterial color="#2D8CFF" transparent opacity={0.3} />
          </mesh>
        </Canvas> */}
      </div>
      <div className="hero-glow" ref={glowRef} />
      <div className="hero-image-card" ref={imageCardRef}>
        <Image
          src="/images/heroimg2.png"
          alt="Premium product experience"
          width={760}
          height={760}
          priority
          unoptimized
        />
      </div>
    </div>
  );
}
