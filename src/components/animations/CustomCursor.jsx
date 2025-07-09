import { useEffect, useState } from "react";

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile/touch device
   const checkIsMobile = () => {
  const isSmallScreen = window.innerWidth <= 767;
  const isTouchOnly = navigator.maxTouchPoints > 0 && !window.matchMedia('(hover: hover)').matches;
  return isSmallScreen || isTouchOnly;
};


    setIsMobile(checkIsMobile());

    // Listen for window resize to handle orientation changes
    const handleResize = () => {
      setIsMobile(checkIsMobile());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Only add mousemove listener if not mobile
    if (!isMobile) {
      const move = (e) => {
        setPosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    }
  }, [isMobile]);

  // Don't render cursor on mobile devices
  if (isMobile) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 w-8 h-8 border-2 border-turmeric rounded-full z-[9999] mix-blend-difference"
      style={{
        transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0)`,
        transition: "transform 0.1s ease-out",
      }}
    />
  );
};

export default CustomCursor;