// components/common/FloatingCircularText.jsx
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import CircularText from "../animations/CircularText";

const FloatingCircularText = () => {
  const [spinDuration, setSpinDuration] = useState(15);
  const [scrollDirection, setScrollDirection] = useState(1); // 1 for down, -1 for up
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef(null);
  const animationFrame = useRef(null);
  const velocityRef = useRef(0);
  const smoothDirectionRef = useRef(1);

  useEffect(() => {
    const handleScroll = () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }

      animationFrame.current = requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const scrollDelta = currentScrollY - lastScrollY.current;
        const scrollSpeed = Math.abs(scrollDelta);
        
        // Determine scroll direction
        if (Math.abs(scrollDelta) > 0.5) { // Small threshold to avoid jitter
          const newDirection = scrollDelta > 0 ? 1 : -1;
          
          // Smooth direction transition using velocity-based interpolation
          const targetDirection = newDirection;
          velocityRef.current = velocityRef.current * 0.8 + scrollDelta * 0.2;
          
          // Smooth interpolation for direction changes
          const directionStrength = Math.min(Math.abs(velocityRef.current) / 10, 1);
          smoothDirectionRef.current = smoothDirectionRef.current * (1 - directionStrength * 0.3) + 
                                       targetDirection * directionStrength * 0.3;
          
          setScrollDirection(smoothDirectionRef.current);
        }
        
        // Speed calculation - much more responsive
        const newDuration = Math.max(0.5, 15 - (scrollSpeed * 2));
        setSpinDuration(newDuration);
        
        lastScrollY.current = currentScrollY;

        // Clear existing timeout
        if (scrollTimeout.current) {
          clearTimeout(scrollTimeout.current);
        }

        // Reset to normal speed and direction after scrolling stops
        scrollTimeout.current = setTimeout(() => {
          setSpinDuration(15);
          // Gradually return to default direction
          smoothDirectionRef.current = smoothDirectionRef.current * 0.95 + 1 * 0.05;
          setScrollDirection(smoothDirectionRef.current);
        }, 150);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 1 }}
      className="fixed bottom-6 right-6 z-50 pointer-events-auto"
    >
      <CircularText 
        text="GURUGRAM • GALLERY • OF • ART •"
        spinDuration={spinDuration}
        scrollDirection={scrollDirection}
        onHover="speedUp"
        className="w-16 h-16 sm:w-20 sm:h-20 text-[8px] sm:text-[9px] text-amber-700 font-bold"
      />
    </motion.div>
  );
};

export default FloatingCircularText;