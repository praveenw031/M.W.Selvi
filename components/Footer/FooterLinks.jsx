'use client';

import React from 'react';
import Link from 'next/link';

export default function FooterLinks() {
  const links = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Business Opportunity', href: '/business-opportunity' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms & Conditions', href: '/terms-and-conditions' },
  ];

  return (
    <div className="footer-col footer-links-col">
      <h3 className="footer-col-title">Quick Links</h3>
      <ul className="footer-links-grid">
        {links.map((link, idx) => (
          <li key={idx} className="footer-link-item">
            <Link href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
