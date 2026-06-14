/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredType, setHoveredType] = useState<'default' | 'button' | 'view' | 'interactive' | 'expand'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 350, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // Custom hover listeners
    const addHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('button, a, [role="button"], input, select, textarea, .interactive-card');
      const viewElements = document.querySelectorAll('.project-card-interactive');
      const expandElements = document.querySelectorAll('.expand-card-interactive');

      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setHoveredType('button'));
        el.addEventListener('mouseleave', () => setHoveredType('default'));
      });

      viewElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setHoveredType('view'));
        el.addEventListener('mouseleave', () => setHoveredType('default'));
      });

      expandElements.forEach((el) => {
        el.addEventListener('mouseenter', () => setHoveredType('expand'));
        el.addEventListener('mouseleave', () => setHoveredType('default'));
      });
    };

    // Periodically re-apply listeners to capture dynamic elements
    const interval = setInterval(addHoverListeners, 1000);
    addHoverListeners();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      clearInterval(interval);
    };
  }, [cursorX, cursorY, isVisible]);

  // Disable cursor rendering on touch devices (mobile, tablet)
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0
      );
    };
    checkTouch();
  }, []);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  const getStyleVars = () => {
    switch (hoveredType) {
      case 'button':
        return {
          width: 56,
          height: 56,
          backgroundColor: 'rgba(17, 17, 17, 0.05)',
          borderColor: '#111',
          borderWidth: '1.5px',
        };
      case 'view':
        return {
          width: 72,
          height: 72,
          backgroundColor: '#111',
          borderColor: 'transparent',
          borderWidth: '0px',
        };
      case 'expand':
        return {
          width: 64,
          height: 64,
          backgroundColor: 'transparent',
          borderColor: '#111',
          borderWidth: '2px',
        };
      default:
        return {
          width: 24,
          height: 24,
          backgroundColor: 'transparent',
          borderColor: 'rgba(17, 17, 17, 0.3)',
          borderWidth: '1px',
        };
    }
  };

  const cursorStyles = getStyleVars();

  return (
    <>
      {/* Outer follow element */}
      <motion.div
        id="custom-cursor-outer"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-300 ease-out"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          width: cursorStyles.width,
          height: cursorStyles.height,
          backgroundColor: cursorStyles.backgroundColor,
          border: `${cursorStyles.borderWidth} solid ${cursorStyles.borderColor}`,
        }}
        animate={{
          scale: 1,
        }}
      >
        {hoveredType === 'view' && (
          <span className="text-[10px] font-sans font-bold tracking-widest text-white uppercase">
            VIEW
          </span>
        )}
        {hoveredType === 'expand' && (
          <span className="text-[10px] font-sans font-bold tracking-widest text-[#111] uppercase">
            OPEN
          </span>
        )}
      </motion.div>

      {/* Tiny inner center dot */}
      <motion.div
        id="custom-cursor-inner"
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111]"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        animate={{
          scale: hoveredType !== 'default' ? 0.2 : 1,
        }}
      />
    </>
  );
}
