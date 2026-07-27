'use client';

import React, { useRef, useEffect, useState } from 'react';
import { 
  FaWhatsapp, 
  FaInstagram, 
  FaFacebookF, 
  FaYoutube, 
  FaLinkedinIn, 
  FaTelegramPlane, 
  FaGithub 
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6'; // FontAwesome6 has X
import { gsap } from 'gsap';

// Simple helper to create magnetic effect on element
const MagneticIcon = ({ children, tooltip, url, color }) => {
  const containerRef = useRef(null);
  const magneticRef = useRef(null);
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const container = containerRef.current;
    const magnetic = magneticRef.current;
    if (!container || !magnetic || typeof window === 'undefined') return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Magnetic attraction (lerp towards cursor position inside container)
      gsap.to(magnetic, {
        x: x * 0.45,
        y: y * 0.45,
        scale: 1.15,
        rotation: x * 0.15, // rotation based on horizontal direction
        duration: 0.3,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      
      // Dynamic shift of box shadow glow
      gsap.to(magnetic, {
        boxShadow: `${-x * 0.2}px ${-y * 0.2}px 15px rgba(102, 178, 255, 0.5)`,
        duration: 0.3
      });
    };

    const handleMouseLeave = () => {
      // Elastic snap back to origin
      gsap.to(magnetic, {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        boxShadow: '0 0 0px rgba(102, 178, 255, 0)',
        duration: 0.6,
        ease: 'elastic.out(1.1, 0.4)',
        overwrite: 'auto'
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      gsap.killTweensOf(magnetic);
    };
  }, []);

  const handleClick = (e) => {
    const magnetic = magneticRef.current;
    if (!magnetic) return;

    const rect = magnetic.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 2;

    const newRipple = {
      id: Date.now(),
      x: x - size / 2,
      y: y - size / 2,
      size
    };

    setRipples((prev) => [...prev, newRipple]);

    // Cleanup ripple
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
    }, 550);
  };

  return (
    <div className="social-icon-wrapper" ref={containerRef}>
      <span className="social-tooltip" style={{ borderBottomColor: color }}>{tooltip}</span>
      <a 
        href={url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="social-icon-magnetic" 
        ref={magneticRef}
        onClick={handleClick}
        style={{ '--hover-color': color }}
      >
        {children}
        {ripples.map((ripple) => (
          <span 
            key={ripple.id} 
            className="social-icon-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: ripple.size,
              height: ripple.size
            }}
          />
        ))}
      </a>
    </div>
  );
};

export default function SocialIcons() {
  const socials = [
    { icon: <FaWhatsapp />, name: 'WhatsApp', url: 'https://wa.me/919876543210', color: '#25D366' },
    { icon: <FaInstagram />, name: 'Instagram', url: 'https://instagram.com', color: '#E1306C' },
    { icon: <FaFacebookF />, name: 'Facebook', url: 'https://facebook.com', color: '#1877F2' },
    { icon: <FaYoutube />, name: 'YouTube', url: 'https://youtube.com', color: '#FF0000' },
    { icon: <FaLinkedinIn />, name: 'LinkedIn', url: 'https://linkedin.com', color: '#0077B5' },
    { icon: <FaXTwitter />, name: 'Twitter (X)', url: 'https://twitter.com', color: '#1DA1F2' },
    { icon: <FaTelegramPlane />, name: 'Telegram', url: 'https://t.me', color: '#0088cc' },
    { icon: <FaGithub />, name: 'GitHub', url: 'https://github.com', color: '#333333' }
  ];

  return (
    <div className="social-icons-section">
      <span className="social-icons-title">Connect With Us</span>
      <div className="social-icons-list">
        {socials.map((social, idx) => (
          <MagneticIcon 
            key={idx} 
            tooltip={social.name} 
            url={social.url} 
            color={social.color}
          >
            {social.icon}
          </MagneticIcon>
        ))}
      </div>
    </div>
  );
}
