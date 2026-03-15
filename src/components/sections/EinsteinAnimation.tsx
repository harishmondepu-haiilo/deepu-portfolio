"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function EinsteinAnimation() {
  const [windowSize, setWindowSize] = useState({ w: 0, h: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => setWindowSize({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (!mounted || windowSize.w === 0) return null;

  const size = 60; // image size in px
  const half = size / 2;

  // Exact screen edges (flush to borders)
  const topLeft =     { x: 0,                      y: 0 };
  const topRight =    { x: windowSize.w - size,     y: 0 };
  const bottomRight = { x: windowSize.w - size,     y: windowSize.h - size };
  const bottomLeft =  { x: 0,                      y: windowSize.h - size };

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden" aria-hidden="true">
      <motion.div
        animate={{
          x: [topLeft.x, topRight.x, bottomRight.x, bottomLeft.x, topLeft.x],
          y: [topLeft.y, topRight.y, bottomRight.y, bottomLeft.y, topLeft.y],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.25, 0.5, 0.75, 1],
        }}
        className="absolute top-0 left-0"
      >
        <img
          src="/einstein-character.png"
          alt=""
          className="w-[60px] h-[60px] object-contain drop-shadow-[0_0_12px_rgba(233,30,140,0.5)]"
          draggable={false}
        />
      </motion.div>
    </div>
  );
}
