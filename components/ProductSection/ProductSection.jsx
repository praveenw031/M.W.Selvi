'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight } from 'react-icons/fi';
import ProductCard from './ProductCard';
import { products } from './products';
import './ProductSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProductSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || typeof window === 'undefined') return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 82%',
        once: true
      }
    });

    tl.fromTo(sectionRef.current, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' })
      .fromTo(headingRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, '-=0.45')
      .fromTo(cardsRef.current.filter(Boolean), { y: 24, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, '-=0.45')
      .fromTo(buttonRef.current, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3');
  }, []);

  const displayedProducts = products.slice(0, 8);

  return (
    <section className="product-section" ref={sectionRef}>
      <div className="product-section__backdrop" aria-hidden="true" />
      <div className="product-section__shell">
        {/* <div className="product-section__heading" ref={headingRef}>
          <p className="product-section__eyebrow">Signature Selection</p>
          <h2>Crafted essentials for elevated living.</h2>
        </div> */}
        <div className="product-section__grid">
          {displayedProducts.map((product, index) => (
            <div key={product.id} ref={(node) => { cardsRef.current[index] = node; }}>
              <ProductCard product={product} index={index} />
            </div>
          ))}
        </div>
        
        <div className="product-section__action" ref={buttonRef}>
          <Link href="/products" className="product-section__more-btn">
            View More Products <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
