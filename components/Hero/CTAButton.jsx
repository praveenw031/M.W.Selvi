'use client';

import { useRef } from 'react';
import { FiArrowRight } from 'react-icons/fi';

export default function CTAButton({
  label = 'Explore Products',
  onClick,
}) {
  const buttonRef = useRef(null);

  const handleMove = (event) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const dx = (x / rect.width - 0.5) * 10;
    const dy = (y / rect.height - 0.5) * 10;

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
    <button
      ref={buttonRef}
      type="button"
      className="cta-button"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <span>{label}</span>

      <span className="arrow">
        <FiArrowRight size={16} />
      </span>
    </button>
  );
}