import React, { useRef, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ImageEffect = ({ src }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.5 });
  const imgRef = useRef();

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        {
          scale: 1,
          rotation: 0,
          opacity: 0.5,
        },
        {
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top 80%",
            end: "bottom 20%",
            scrub: true,
          },
          scale: 1.1,
          rotation: 5,
          opacity: 1,
          duration: 2,
          ease: "power2.out",
        }
      );
    }
  }, []);

  useEffect(() => {
    if (inView) {
      controls.start({ scale: 1.05 });
    } else {
      controls.start({ scale: 1 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      className="overflow-hidden rounded-2xl shadow-lg"
      whileHover={{ scale: 1.15, rotate: 3 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <img
        ref={imgRef}
        src={src}
        alt="Art"
        className="w-full h-auto object-cover transition-transform duration-700 ease-in-out"
      />
    </motion.div>
  );
};

export default ImageEffect;
