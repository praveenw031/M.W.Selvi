'use client';

import { useRef } from 'react';
import './Hero.css';
import HeroText from './HeroText';
import HeroScene from './HeroScene';

export default function Hero() {
  const heroRef = useRef(null);

  return (
    <section className="hero-shell" ref={heroRef}>
      <div className="hero-content">
        <HeroText />
        <div className="hero-stage">
          <div className="hero-blur" />
          <div className="hero-float" />
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
