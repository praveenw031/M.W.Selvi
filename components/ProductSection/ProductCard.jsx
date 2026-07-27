'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { gsap } from 'gsap';
import { FiArrowRight } from 'react-icons/fi';
import './ProductSection.css';

export default function ProductCard({ product, index }) {
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const titleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const title = titleRef.current;
    const cta = ctaRef.current;
    if (!card || !image || !title || !cta) return;

    const tl = gsap.timeline({ delay: index * 0.08 });
    tl.fromTo(card, { opacity: 0, y: 34, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo(image, { scale: 1.1, opacity: 0.7 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' }, '-=0.4')
      .fromTo([title, cta], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: 'power2.out' }, '-=0.35');

    const handleMove = (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        duration: 0.6,
        ease: 'power3.out',
        rotateX: py * -4,
        rotateY: px * 4,
        translateZ: 10,
        scale: 1.015,
        y: -4,
        overwrite: true
      });
    };

    const handleLeave = () => {
      gsap.to(card, {
        duration: 0.6,
        ease: 'power3.out',
        rotateX: 0,
        rotateY: 0,
        translateZ: 0,
        scale: 1,
        y: 0,
        overwrite: true
      });
    };

    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerleave', handleLeave);

    return () => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
      tl.kill();
      gsap.killTweensOf(card);
    };
  }, [index]);

  // Compute slug from product name
  const slug = product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return (
    <article className="product-card" ref={cardRef}>
      <div className="product-card__image-wrap">
        <Image
          ref={imageRef}
          src={product.image}
          alt={product.name}
          width={300}
          height={380}
          className="product-card__image"
          sizes="(max-width: 768px) 100vw, 300px"
          unoptimized
        />
      </div>
      <div className="product-card__body">
        <div className="product-card__brand">{product.brand}</div>
        <h3 ref={titleRef} className="product-card__title">{product.name}</h3>
        {/* <p className="product-card__description">{product.description}</p> */}
        <div className="product-card__meta">
          <span className="product-card__stock">{product.stock}</span>
          <span className="product-card__price">{product.price}</span>
        </div>
        <Link href={`/products/${slug}`} ref={ctaRef} className="product-card__cta">
          View Details <FiArrowRight />
        </Link>
      </div>
    </article>
  );
}

