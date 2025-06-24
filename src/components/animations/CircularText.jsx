// components/ui/CircularText.jsx
import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

const getRotationTransition = (duration, from, to, loop = true) => ({
  from: from,
  to: to,
  ease: "linear",
  duration: duration,
  type: "tween",
  repeat: loop ? Infinity : 0,
});

const getTransition = (duration, from, to) => ({
  rotate: getRotationTransition(duration, from, to),
  scale: {
    type: "spring",
    damping: 20,
    stiffness: 300,
  },
});

const CircularText = ({
  text,
  spinDuration = 20,
  scrollDirection = 1, // New prop for scroll direction
  onHover = "speedUp",
  className = "",
}) => {
  const letters = Array.from(text);
  const controls = useAnimation();
  const [currentRotation, setCurrentRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Calculate rotation direction based on scroll direction
    const rotationIncrement = scrollDirection > 0 ? 360 : -360;
    const targetRotation = currentRotation + rotationIncrement;

    if (!isHovered) {
      controls.start({
        rotate: targetRotation,
        scale: 1,
        transition: getTransition(spinDuration, currentRotation, targetRotation),
      });
    }
  }, [spinDuration, scrollDirection, controls, currentRotation, isHovered]);

  const handleHoverStart = () => {
    if (!onHover) return;
    setIsHovered(true);

    let newSpinDuration = spinDuration;
    let newScale = 1;
    let shouldPause = false;

    switch (onHover) {
      case "slowDown":
        newSpinDuration = spinDuration * 2;
        break;
      case "speedUp":
        newSpinDuration = spinDuration / 4;
        break;
      case "pause":
        shouldPause = true;
        break;
      case "goBonkers":
        newSpinDuration = spinDuration / 20;
        newScale = 0.8;
        break;
      default:
        return;
    }

    if (shouldPause) {
      controls.start({
        rotate: currentRotation,
        scale: 1,
        transition: {
          rotate: { type: "spring", damping: 20, stiffness: 300, duration: 0.2 },
          scale: { type: "spring", damping: 20, stiffness: 300 },
        },
      });
    } else {
      // Maintain scroll direction even during hover
      const rotationIncrement = scrollDirection > 0 ? 360 : -360;
      const targetRotation = currentRotation + rotationIncrement;
      
      controls.start({
        rotate: targetRotation,
        scale: newScale,
        transition: getTransition(newSpinDuration, currentRotation, targetRotation),
      });
    }
  };

  const handleHoverEnd = () => {
    if (!onHover) return;
    setIsHovered(false);

    // Return to normal rotation with current scroll direction
    const rotationIncrement = scrollDirection > 0 ? 360 : -360;
    const targetRotation = currentRotation + rotationIncrement;

    controls.start({
      rotate: targetRotation,
      scale: 1,
      transition: getTransition(spinDuration, currentRotation, targetRotation),
    });
  };

  return (
    <motion.div
      initial={{ rotate: 0 }}
      className={`mx-auto rounded-full font-black text-center cursor-pointer origin-center ${className}`}
      animate={controls}
      onUpdate={(latest) => {
        if (typeof latest.rotate === 'number') {
          setCurrentRotation(parseFloat(latest.rotate.toFixed(2)));
        }
      }}
      onMouseEnter={handleHoverStart}
      onMouseLeave={handleHoverEnd}
    >
      {letters.map((letter, i) => {
        const rotation = (360 / letters.length) * i;
        const factor = Number((Math.PI / letters.length).toFixed(0));
        const x = factor * i;
        const y = factor * i;
        const transform = `rotateZ(${rotation}deg) translate3d(${x}px, ${y}px, 0)`;

        return (
          <span
            key={i}
            className="absolute inline-block inset-0 transition-all duration-500 ease-[cubic-bezier(0,0,0,1)]"
            style={{ transform, WebkitTransform: transform }}
          >
            {letter}
          </span>
        );
      })}
    </motion.div>
  );
};

export default CircularText;