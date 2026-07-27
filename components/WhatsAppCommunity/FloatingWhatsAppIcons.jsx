'use client';

import { useMemo } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingWhatsAppIcons() {
  const icons = useMemo(
    () => [
      { top: '10%', left: '8%', delay: '0s', rotate: '-12deg' },
      { top: '22%', left: '84%', delay: '0.35s', rotate: '12deg' },
      { top: '72%', left: '12%', delay: '0.15s', rotate: '9deg' },
      { top: '72%', left: '86%', delay: '0.5s', rotate: '-7deg' },
    ],
    []
  );

  return (
    <div className="whatsapp-community__floating-icons" aria-hidden="true">
      {icons.map((icon, index) => (
        <span
          key={index}
          className="whatsapp-community__floating-icon"
          style={{ top: icon.top, left: icon.left, animationDelay: icon.delay, transform: `rotate(${icon.rotate})` }}
        >
          <FaWhatsapp size={20} />
        </span>
      ))}
    </div>
  );
}
