import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function useIsTouch() {
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  return isTouch;
}

export default function CursorGlow() {
  const isTouch = useIsTouch();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 22 });

  useEffect(() => {
    if (isTouch) return;
    const move = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY, isTouch]);

  if (isTouch) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 hidden md:block" aria-hidden>
      <motion.div
        className="absolute rounded-full bg-primary/5 blur-[80px]"
        style={{ width: 400, height: 400, x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
      />
      <motion.div
        className="absolute rounded-full bg-primary/8 blur-[20px]"
        style={{ width: 80, height: 80, x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
      />
    </div>
  );
}
