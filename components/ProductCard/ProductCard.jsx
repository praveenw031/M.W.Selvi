"use client";

import { useRef } from "react";
import Link from "next/link";
import styles from "./ProductCard.module.css";
import { FaStar, FaShoppingBag, FaEye } from "react-icons/fa";

export default function ProductCard({ product }) {
  const cardRef = useRef(null);

  if (!product) return null;

  // Mouse 3D tilt interaction effect
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8; // Max 8 deg tilt
    const rotateY = ((x - centerX) / centerX) * 8;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.productCard} product-card-anim`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Top Badges */}
      <div className={styles.badgeContainer}>
        <span
          className={`${styles.stockBadge} ${
            product.stockStatus === "In Stock" ? styles.inStock : styles.limitedStock
          }`}
        >
          {product.stockStatus || "In Stock"}
        </span>
        {product.netContent && (
          <span className={styles.netContentBadge}>{product.netContent}</span>
        )}
      </div>

      {/* Image Container with Zoom Effect */}
      <div className={styles.imageContainer}>
        <img
          src={product.image}
          alt={product.name || product.title}
          className={styles.productImage}
          loading="lazy"
        />
        <div className={styles.hoverOverlay}>
          <Link href={`/products/${product.slug || product.id}`} className={styles.quickViewBtn}>
            <FaEye /> View Details
          </Link>
        </div>
      </div>

      {/* Card Content */}
      <div className={styles.cardContent}>
        <div className={styles.brandName}>{product.brand || "Assure"}</div>
        <h3 className={styles.productName}>
          <Link href={`/products/${product.slug || product.id}`}>
            {product.name || product.title}
          </Link>
        </h3>

        <p className={styles.shortDescription}>
          {product.shortDescription || product.description}
        </p>

        {/* Rating Stars */}
        <div className={styles.ratingRow}>
          <div className={styles.stars}>
            <FaStar className={styles.starIcon} />
            <span className={styles.ratingVal}>{product.rating || 4.8}</span>
          </div>
          <span className={styles.reviewsCount}>
            ({product.reviewsCount || 100} reviews)
          </span>
        </div>

        {/* Footer Pricing & CTA */}
        <div className={styles.cardFooter}>
          <div className={styles.priceContainer}>
            <span className={styles.currentPrice}>{product.price}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>{product.originalPrice}</span>
            )}
          </div>

          <Link href={`/products/${product.slug || product.id}`} className={styles.blueCtaBtn}>
            <FaShoppingBag />
            <span>Add to Cart</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
