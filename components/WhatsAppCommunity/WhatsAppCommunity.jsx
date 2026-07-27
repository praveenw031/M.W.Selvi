'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FloatingWhatsAppIcons from './FloatingWhatsAppIcons';
import JoinButton from './JoinButton';
import './WhatsAppCommunity.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(SplitText, ScrollTrigger);
}

export default function WhatsAppCommunity() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || typeof window === 'undefined') return;

    const split = new SplitText(headingRef.current, { type: 'lines', linesClass: 'line' });
    const lines = split.lines;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 85%',
        once: true,
      },
    });

    tl.fromTo(sectionRef.current, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' })
      .fromTo(lines, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, '-=0.45')
      .fromTo([descRef.current, ctaRef.current, sceneRef.current], { y: 20, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.75, stagger: 0.1, ease: 'power3.out' }, '-=0.45');

    gsap.to('.whatsapp-community__floating-icon', {
      y: '+=10',
      rotate: '+=6',
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.15,
    });

    return () => {
      split.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      gsap.killTweensOf('.whatsapp-community__floating-icon');
    };
  }, []);

  return (
    <section className="whatsapp-community" ref={sectionRef}>
      <div className="whatsapp-community__background" aria-hidden="true" />
      <FloatingWhatsAppIcons />
      <div className="whatsapp-community__content">
        <h2 ref={headingRef} className="whatsapp-community__heading">
          CREATE A STRONGEST<br />BUSINESS COMMUNITY
        </h2>
        <p ref={descRef} className="whatsapp-community__description">
          Connect with entrepreneurs, healthcare professionals, and business leaders. Learn, grow, and build success together through our official WhatsApp Community.
        </p>
        <div ref={ctaRef} className="whatsapp-community__cta-wrap">
          <JoinButton />
        </div>
       
      </div>
    </section>
  );
}
