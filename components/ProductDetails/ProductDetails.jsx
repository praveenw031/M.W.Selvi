"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  FiHeart,
  FiCheckCircle,
  FiShoppingBag,
} from "react-icons/fi";
import {
  FaStar,
  FaFire,
  FaHandshake,
  FaWhatsapp,
} from "react-icons/fa";
import "./ProductDetails.css";

// ─── WhatsApp number to send orders to ────────────────────────
const WHATSAPP_NUMBER = "919789350730"; // Country code + number, no +

export default function ProductDetails({ product }) {
  const data = product || {};

  const [activeImage, setActiveImage] = useState(data.image || "");
  const [selectedThumb, setSelectedThumb] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);

  // Update active image when product changes
  useEffect(() => {
    if (data.image) setActiveImage(data.image);
  }, [data.image]);

  // ── Build WhatsApp message ────────────────────────────────────
  const buildWhatsAppUrl = () => {
    const productName = data.name || "this product";
    const price = data.price || "";
    const content = data.netContent ? ` (${data.netContent})` : "";
    const message = `Hello! I'm interested in ordering:\n\n🛍️ *${productName}*${content}\n💰 MRP: ${price}\n\nPlease confirm availability and guide me on how to proceed. Thank you!`;
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  };

  const thumbnails = data.thumbnails?.length ? data.thumbnails : [data.image];

  return (
    <div className="product-details-container">
      <div className="product-details-grid">
        {/* LEFT COLUMN: Gallery */}
        <div className="gallery-section">
          <div className="main-image-wrapper">
            <div className="main-image-container">
              <Image
                src={activeImage || "/placeholder.png"}
                alt={data.name || "Product"}
                width={500}
                height={550}
                className="main-product-image"
                priority
                unoptimized
              />
            </div>
          </div>

          {thumbnails.length > 1 && (
            <div className="thumbnails-row">
              {thumbnails.map((thumb, index) => (
                <button
                  key={index}
                  className={`thumbnail-button ${selectedThumb === index ? "active" : ""}`}
                  onClick={() => {
                    setActiveImage(thumb);
                    setSelectedThumb(index);
                  }}
                >
                  <Image
                    src={thumb}
                    alt={`${data.name} thumb ${index + 1}`}
                    width={80}
                    height={80}
                    className="thumbnail-image"
                    unoptimized
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Details */}
        <div className="info-section">
          {/* Brand */}
          {data.brand && (
            <div className="brand-title">{data.brand}</div>
          )}

          {/* Product Name */}
          <h1 className="product-title-text">{data.name}</h1>

          {/* Net Content badge */}
          {data.netContent && (
            <div className="net-content-badge">
              <span>📦 {data.netContent}</span>
            </div>
          )}

          {/* Rating */}
          <div className="rating-row">
            <div className="stars-wrapper">
              {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                  key={star}
                  className={`star-icon ${star <= Math.round(data.rating || 4.8) ? "filled" : "half-filled"}`}
                />
              ))}
            </div>
            <span className="rating-value">{data.rating || 4.8} Rating</span>
            <span className="reviews-link">({data.reviewsCount || 100} reviews)</span>
          </div>

          {/* Price — MRP in ₹ */}
          <div className="price-display">
            <span className="price-rupee-label">MRP:</span>
            <span className="price-inr">{data.price || "₹0"}</span>
            <span className="price-tax-note ms-1">(Inclusive of all taxes)</span>
          </div>

          {/* Description */}
          {data.shortDescription && (
            <p className="product-description-para short-desc">
              {data.shortDescription}
            </p>
          )}

          {/* Benefits */}
          {data.benefits && data.benefits.length > 0 && (
            <div className="benefits-list">
              {data.benefits.map((b, i) => (
                <div key={i} className="benefit-item">
                  <FiCheckCircle className="benefit-icon" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          )}

          {/* ─── WhatsApp Order Button ─────────────────────────── */}
          {/* <div className="actions-button-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-order-btn"
            >
              <FaWhatsapp className="wa-icon" />
              Order on WhatsApp
            </a>
          </div> */}

          {/* Wishlist */}
          <div className="aux-actions-row">
          {/* ─── WhatsApp Order Button ─────────────────────────── */}
            
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-order-btn"
            >
              <FaWhatsapp className="wa-icon me-2" />
              Order on WhatsApp
            </a>

            <button
              className={`aux-action-link ${wishlisted ? "active" : ""}`}
              onClick={() => setWishlisted(!wishlisted)}
            >
              <FiHeart className={`aux-icon ${wishlisted ? "heart-filled" : ""}`} />
              {wishlisted ? "ADDED TO WISHLIST" : "ADD TO WISHLIST"}
            </button>
            
          </div>

          {/* Stock Status */}
          {data.stockStatus && (
            <div className="stock-row mb-2">
              <span className={`stock-status ${data.stockStatus === "In Stock" ? "in-stock" : "out-stock"}`}>
                ● {data.stockStatus}
              </span>
            </div>
          )}
  
  
          {/* Product Meta */}
          <div className="meta-list">
            {data.subCategory && (
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value highlight-sku">{data.subCategory}</span>
              </div>
            )}
            {data.mainCategory && (
              <div className="meta-item">
                <span className="meta-label">Section:</span>
                <span className="meta-value">{data.mainCategory}</span>
              </div>
            )}
          </div>

          {/* Full Description */}
          {data.description && (
            <p className="product-description-para">{data.description}</p>
          )}

          {/* Usage */}
          {data.usage && (
            <div className="usage-box">
              <div className="usage-title">How to Use</div>
              <p className="usage-text">{data.usage}</p>
            </div>
          )}

          {/* Feature badges */}
          <div className="highlight-badges-box">
            <div className="badge-item">
              <div className="badge-icon-container bg-green">
                <FaHandshake className="feature-icon" />
              </div>
              <div className="badge-text-wrap">
                <div className="badge-title">Great Daily Deal</div>
                <div className="badge-desc">We Providing Quality Products</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
