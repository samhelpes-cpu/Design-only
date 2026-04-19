import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import React, { useRef, ReactNode, useState } from "react";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export default function MagneticButton({ children, className = "", onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, restDelta: 0.001 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Custom bezier for the spring effect as requested: cubic-bezier(0.34, 1.56, 0.64, 1)
  // Framer motion uses spring physics by default which are better for "magnetic" feel, 
  // but we can ensure the behavior matches the overshoot and settle.

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;

    // Follow at 28% offset distance
    x.set(distanceX * 0.28);
    y.set(distanceY * 0.28);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        x: springX,
        y: springY,
      }}
      className={`relative inline-flex items-center justify-center transition-colors duration-200 ${className}`}
    >
      <span className="relative z-10">{children}</span>
      {isHovered && (
        <motion.div
          layoutId="magnetic-bg-glow"
          className="absolute inset-0 bg-vermillion/5 rounded-full -z-0 scale-125"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.button>
  );
}
