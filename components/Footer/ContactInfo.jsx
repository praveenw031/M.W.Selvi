'use client';

import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';

export default function ContactInfo() {
  return (
    <div className="footer-col footer-brand-col">
      {/* Brand Identity */}
      <div className="footer-brand">
        <div className="footer-logo-wrap">
          {/* Elegant Tech-Helix SVG Logo */}
          <svg
            className="footer-logo-svg"
            viewBox="0 0 50 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="25" cy="25" r="23" stroke="#2D8CFF" strokeWidth="2.5" strokeDasharray="6 4" />
            <path
              d="M17 17C21.5 21.5 28.5 28.5 33 33"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M33 17C28.5 21.5 21.5 28.5 17 33"
              stroke="#66B2FF"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="25" cy="25" r="5" fill="#2D8CFF" />
            <circle cx="17" cy="17" r="3" fill="#FFFFFF" />
            <circle cx="33" cy="33" r="3" fill="#FFFFFF" />
            <circle cx="33" cy="17" r="3" fill="#66B2FF" />
            <circle cx="17" cy="33" r="3" fill="#66B2FF" />
          </svg>
          <span className="footer-brand-name">SELVI</span>
        </div>
        <p className="footer-brand-desc">
          Building the future of Healthcare, Wellness, and Business through premium products and innovative digital solutions.
        </p>
      </div>

      {/* Contact Details List */}
      <div className="footer-contact-list">
        <div className="footer-contact-item">
          <div className="footer-contact-icon-wrapper" aria-hidden="true">
            <FaMapMarkerAlt />
          </div>
          <div className="footer-contact-details">
            <span className="footer-contact-label">Address</span>
            <span className="footer-contact-value">
              123 Premium Tech Park, Healthcare Zone, Bangalore, KA, India
            </span>
          </div>
        </div>

        <div className="footer-contact-item">
          <div className="footer-contact-icon-wrapper" aria-hidden="true">
            <FaPhoneAlt />
          </div>
          <div className="footer-contact-details">
            <span className="footer-contact-label">Mobile Number</span>
            <a href="tel:+919876543210" className="footer-contact-value">
              +91 98765 43210
            </a>
          </div>
        </div>

        <div className="footer-contact-item">
          <div className="footer-contact-icon-wrapper" aria-hidden="true">
            <FaEnvelope />
          </div>
          <div className="footer-contact-details">
            <span className="footer-contact-label">Email Address</span>
            <a href="mailto:info@selvimarketing.com" className="footer-contact-value">
              info@selvimarketing.com
            </a>
          </div>
        </div>

        <div className="footer-contact-item">
          <div className="footer-contact-icon-wrapper" aria-hidden="true">
            <FaClock />
          </div>
          <div className="footer-contact-details">
            <span className="footer-contact-label">Working Hours</span>
            <span className="footer-contact-value">
              Mon - Sat: 9:00 AM - 6:00 PM (IST)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
