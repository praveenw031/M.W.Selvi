import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger globally if window is defined
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Split text helper that handles split character/word animations.
 * Tries to use GSAP's SplitText plugin if available, otherwise falls back to a clean manual split.
 */
export const animateSplitReveal = (element, delay = 0) => {
  if (!element || typeof window === 'undefined') return null;

  try {
    const text = element.innerText;
    element.innerHTML = '';
    
    const chars = text.split('').map(char => {
      const span = document.createElement('span');
      span.style.display = 'inline-block';
      span.style.opacity = '0';
      span.style.transform = 'translateY(100%) rotate(5deg)';
      span.innerText = char === ' ' ? '\u00A0' : char; // preserve non-breaking space
      element.appendChild(span);
      return span;
    });

    return gsap.to(chars, {
      opacity: 1,
      y: 0,
      rotate: 0,
      duration: 0.8,
      stagger: 0.03,
      ease: 'back.out(1.7)',
      delay: delay,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  } catch (err) {
    console.warn('Split text animation error:', err);
    // Simple fade fallback
    return gsap.fromTo(element, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, delay });
  }
};

/**
 * Creates a slow floating loop animation for elements like the marketing image.
 */
export const createFloatingLoop = (element, yDistance = 15, duration = 4) => {
  if (!element || typeof window === 'undefined') return null;

  return gsap.to(element, {
    y: `+=${yDistance}`,
    duration: duration,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });
};

/**
 * Staggered fade and slide animation for the footer columns.
 */
export const animateFooterEntrance = (footerContainer, columnSelector, delay = 0.1) => {
  if (!footerContainer || typeof window === 'undefined') return null;

  const columns = footerContainer.querySelectorAll(columnSelector);
  
  // Set initial state
  gsap.set(columns, { opacity: 0, y: 50 });

  return gsap.to(columns, {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power3.out',
    delay: delay,
    scrollTrigger: {
      trigger: footerContainer,
      start: 'top 80%',
      toggleActions: 'play none none none',
    }
  });
};

/**
 * Glow flicker animation for borders or backgrounds.
 */
export const createGlowPulse = (element, minOpacity = 0.4, maxOpacity = 0.8, duration = 3) => {
  if (!element || typeof window === 'undefined') return null;

  return gsap.fromTo(element, 
    { opacity: minOpacity, filter: 'drop-shadow(0 0 5px rgba(102, 178, 255, 0.4))' },
    {
      opacity: maxOpacity,
      filter: 'drop-shadow(0 0 20px rgba(102, 178, 255, 0.85))',
      duration: duration,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut'
    }
  );
};

/**
 * Magnetic button / icon hover effect wrapper.
 * Will tilt/move the element slightly towards the mouse pointer.
 */
export const initMagneticEffect = (element, strength = 0.3) => {
  if (!element || typeof window === 'undefined') return () => {};

  const onMouseMove = (e) => {
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(element, {
      x: x * strength,
      y: y * strength,
      duration: 0.3,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  const onMouseLeave = () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
      overwrite: 'auto'
    });
  };

  element.addEventListener('mousemove', onMouseMove);
  element.addEventListener('mouseleave', onMouseLeave);

  return () => {
    element.removeEventListener('mousemove', onMouseMove);
    element.removeEventListener('mouseleave', onMouseLeave);
  };
};
