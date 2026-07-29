// 'use client';

// import React, { useEffect, useRef } from 'react';
// import { gsap } from 'gsap';
// import { ScrollTrigger } from 'gsap/ScrollTrigger';

// import FooterScene from './FooterScene';
// import ContactInfo from './ContactInfo';
// import MarketingImage from './MarketingImage';
// import FooterLinks from './FooterLinks';
// import SocialIcons from './SocialIcons';
// import { animateFooterEntrance, animateSplitReveal } from '@/animations/footerAnimation';
// import './Footer.css';

// export default function Footer() {
//   const footerRef = useRef(null);
//   const bottomRef = useRef(null);

//   useEffect(() => {
//     if (typeof window === 'undefined') return;

//     // Register ScrollTrigger plugin
//     gsap.registerPlugin(ScrollTrigger);

//     // 1. Column stagger entrance animation
//     const entranceTween = animateFooterEntrance(footerRef.current, '.footer-col', 0.15);

//     // 2. Premium title split reveal animations
//     const splitTitles = footerRef.current.querySelectorAll('.footer-col-title');
//     const titleTweens = [];
//     splitTitles.forEach((title) => {
//       const tween = animateSplitReveal(title, 0.3);
//       if (tween) titleTweens.push(tween);
//     });

//     // 3. Staggered reveal for bottom footer contents
//     const bottomElements = bottomRef.current.children;
//     gsap.set(bottomElements, { opacity: 0, y: 15 });
    
//     const bottomTween = gsap.to(bottomElements, {
//       opacity: 1,
//       y: 0,
//       duration: 0.8,
//       stagger: 0.2,
//       ease: 'power2.out',
//       scrollTrigger: {
//         trigger: bottomRef.current,
//         start: 'top 95%',
//         toggleActions: 'play none none none',
//       }
//     });

//     return () => {
//       // Safely kill all active animations on unmount to prevent memory leaks
//       if (entranceTween) entranceTween.kill();
//       titleTweens.forEach((t) => t && t.kill());
//       if (bottomTween) bottomTween.kill();
      
//       // Kill all ScrollTriggers created in this component
//       ScrollTrigger.getAll().forEach((trigger) => {
//         if (trigger.trigger && (footerRef.current?.contains(trigger.trigger) || trigger.trigger === bottomRef.current)) {
//           trigger.kill();
//         }
//       });
//     };
//   }, []);

//   return (
//     <footer className="premium-footer" ref={footerRef}>
//       {/* 1. Animated Top Glow Border */}
//       <div className="footer-glow-border" aria-hidden="true" />

//       {/* 2. Three.js Background Canvas Scene */}
//       <FooterScene />

//       {/* 3. Deep radial glow points in background */}
//       <div className="footer-bg-glow footer-bg-glow-left" aria-hidden="true" />
//       <div className="footer-bg-glow footer-bg-glow-right" aria-hidden="true" />

//       {/* 4. Main grid content container */}
//       <div className="footer-container">
//         <div className="footer-grid">
          
//           {/* LEFT: Branding and detailed contact cards */}
//           <ContactInfo />

//           {/* CENTER: Floating 3D parallax marketing image */}
//           <MarketingImage />

//           {/* RIGHT: Quick Navigation links & Magnetic Social panel */}
//           <div className="footer-col footer-links-col">
//             <FooterLinks />
//             <SocialIcons />
//           </div>

//         </div>

//         {/* 5. Bottom Copyright, Divider & Legal Credits */}
//         <div className="footer-bottom" ref={bottomRef}>
          
//           {/* Animated gradient divider */}
//           <div className="footer-divider-container" aria-hidden="true">
//             <div className="footer-divider" />
//           </div>

//           <div className="footer-bottom-content">
//             <p className="footer-copyright">
//               © {new Date().getFullYear()} Selvi Marketing Pvt Ltd. All Rights Reserved.
//             </p>
            
//             <p className="footer-credits">
//               Made with <span className="footer-heart">❤</span> using Next.js, Three.js & GSAP
//             </p>

//             <div className="footer-bottom-links">
//               <a href="/privacy-policy" className="footer-bottom-link">Privacy Policy</a>
//               <a href="/terms-and-conditions" className="footer-bottom-link">Terms</a>
//               <a href="/cookies" className="footer-bottom-link">Cookies</a>
//             </div>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// }

"use client";

import Link from "next/link";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";

import { FiPhone, FiMail } from "react-icons/fi";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Logo */}
        {/* <div className="footer-logo">
          <h2>SELVI</h2>
        </div> */}

        {/* Contact */}
        <div className="footer-contact">

          <a href="tel:+919876543210" className="contact-item">
            <FiPhone />
            <span>+91 97893 50730</span>
          </a>

          <a href="mailto:support@selvi.com" className="contact-item">
            <FiMail />
            <span>rosengo2012@gmail.com</span>
          </a>

        </div>

        {/* Social Icons */}
        <div className="footer-social">

          <Link href="/" target="_blank" className="social-icon">
            <FaWhatsapp />
          </Link>

          <Link href="/" target="_blank" className="social-icon">
            <FaInstagram />
          </Link>

          <Link href="/" target="_blank" className="social-icon">
            <FaFacebookF />
          </Link>

          <Link href="/" target="_blank" className="social-icon">
            <FaYoutube />
          </Link>

        </div>

        {/* Copyright */}
        <div className="footer-bottom">
          © 2026 Selvi. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}