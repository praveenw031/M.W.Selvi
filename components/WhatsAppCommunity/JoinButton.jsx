'use client';

import { useRef } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_LINK = 'https://wa.me/1234567890';

export default function JoinButton() {
  const buttonRef = useRef(null);

  const handleMove = (event) => {
    const button = buttonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const dx = (x / rect.width - 0.5) * 8;
    const dy = (y / rect.height - 0.5) * 8;
    button.style.setProperty('--mx', `${dx}px`);
    button.style.setProperty('--my', `${dy}px`);
  };

  const handleLeave = () => {
    const button = buttonRef.current;
    if (!button) return;
    button.style.setProperty('--mx', '0px');
    button.style.setProperty('--my', '0px');
  };

  return (
    <a
      ref={buttonRef}
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      className="whatsapp-community__button"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span className="whatsapp-community__button-icon">
        <FaWhatsapp size={20} />
      </span>
      <span>Join WhatsApp Community</span>
      <span className="whatsapp-community__button-arrow">↗</span>
    </a>
  );
}
