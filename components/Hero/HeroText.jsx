'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CTAButton from './CTAButton';

import { useRouter } from "next/navigation";

if (typeof window !== 'undefined') {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

export default function HeroText({ onCtaHover }) {
const router = useRouter();

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    if (!titleRef.current || typeof window === 'undefined') return;

    const split = new SplitText(titleRef.current, { type: 'lines', linesClass: 'line' });
    const lines = split.lines;

    gsap.set([subtitleRef.current, ctaRef.current], { y: 24, opacity: 0 });
    gsap.set(lines, { y: 48, opacity: 0 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.to(lines, {
      y: 0,
      opacity: 1,
      duration: 1.05,
      stagger: 0.14
    })
      .to([subtitleRef.current, ctaRef.current], {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12
      }, '-=0.35');

    ScrollTrigger.create({
      trigger: titleRef.current,
      start: 'top 85%',
      once: true,
      onEnter: () => tl.play()
    });

    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="hero-copy">
      <div className="hero-eyebrow">Luxury Product Experience</div>
      <h1 ref={titleRef} className="hero-title">
        <span className="line"><span>NEXT</span></span>
        <span className="line"><span>GENERATION</span></span>
        <span className="line"><span>PRODUCTS</span></span>
      </h1>
      <p ref={subtitleRef} className="hero-subtitle">
        A premium product narrative designed for modern, immersive digital experiences.
      </p>
     <div ref={ctaRef} className="hero-cta">
  <CTAButton
    label="Explore Products"
    onClick={() => router.push("/products")}
  />
</div>
    </div>
  );
}
