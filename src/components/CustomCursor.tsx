'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';

export default function CustomCursor() {
  const pathname = usePathname();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (pathname.startsWith('/resume')) return;

    const updatePointerPosition = (e: PointerEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('pointermove', updatePointerPosition);
    window.addEventListener('pointerover', handlePointerOver);

    return () => {
      window.removeEventListener('pointermove', updatePointerPosition);
      window.removeEventListener('pointerover', handlePointerOver);
    };
  }, [pathname]);

  if (pathname.startsWith('/resume')) return null;

  return (
    <>
      {/* Small dot that exactly follows cursor */}
      <motion.div
        className="site-custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: isHovering ? 'transparent' : '#fff',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
        }}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          opacity: 1,
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0 }}
      />

      {/* Larger trailing circle that expands on hover */}
      <motion.div
        className="site-custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '40px',
          height: '40px',
          border: '1px solid #fff',
          backgroundColor: isHovering ? '#fff' : 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          mixBlendMode: 'difference',
        }}
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
      />
    </>
  );
}
