'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';

export default function MarketingImage() {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const floatRef = useRef(null);
  const frameRef = useRef(null);
  const motionRef = useRef({ tx: 0, ty: 0, tz: 0, rotateX: 0, rotateY: 0, scale: 1 });

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow || typeof window === 'undefined') return;

    // Animation tick loop for ultra-smooth 60 FPS LERP transform rendering
    const tick = () => {
      const state = motionRef.current;

      // Update card 3D transforms
      card.style.transform = `perspective(1200px) rotateX(${state.rotateX}deg) rotateY(${state.rotateY}deg) translate3d(${state.tx}px, ${state.ty}px, ${state.tz}px) scale(${state.scale})`;

      // Update background glow shifting
      glow.style.transform = `translate3d(${state.tx * 0.4}px, ${state.ty * 0.4}px, 0) scale(${0.9 + state.scale * 0.1})`;

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    // Mouse interactive handlers
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      // Normalize mouse coordinates around the card center (-0.5 to 0.5)
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;

      const tx = px * 35;          // Parallax shift X
      const ty = py * -30;         // Parallax shift Y
      const rotateY = px * 22;     // 3D rotation Y
      const rotateX = py * -18;    // 3D rotation X
      const tz = 50;               // Z push
      const scale = 1.05;          // Hover scale

      gsap.to(motionRef.current, {
        duration: 0.85,
        ease: 'power3.out',
        tx,
        ty,
        tz,
        rotateX,
        rotateY,
        scale,
        overwrite: 'auto'
      });
    };

    const handleMouseLeave = () => {
      // Smoothly snap back to center state
      gsap.to(motionRef.current, {
        duration: 0.95,
        ease: 'power3.out',
        tx: 0,
        ty: 0,
        tz: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        overwrite: 'auto'
      });
    };

    // Subtly float card up and down
    const floatAnim = gsap.to(floatRef.current, {
      y: '+=12',
      duration: 3.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1
    });

    card.addEventListener('pointermove', handleMouseMove);
    card.addEventListener('pointerleave', handleMouseLeave);

    return () => {
      card.removeEventListener('pointermove', handleMouseMove);
      card.removeEventListener('pointerleave', handleMouseLeave);
      floatAnim.kill();
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      gsap.killTweensOf(motionRef.current);
    };
  }, []);

  return (
    <div className="footer-col footer-marketing-col">
      <div ref={floatRef} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <div className="marketing-card-outer" ref={cardRef}>
          {/* Neon Glow behind card */}
          <div className="marketing-card-glow" ref={glowRef} />

          <div className="marketing-card-inner">
            {/* Glass reflection overlay */}
            <div className="marketing-card-reflection" />

            {/* Main Marketing Image */}
            <Image
              src="/images/footerimg.png"
              alt="Premium DNA Helix and Healthcare Technology representation"
              className="marketing-card-image"
              width={380}
              height={380}
              priority
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}
