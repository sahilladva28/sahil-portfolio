import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

export default function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const spring = useSpring(0, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(pct);
      spring.set(pct);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [spring]);

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-border/30">
      <motion.div
        className="h-full bg-gradient-to-r from-primary via-cyan-400 to-blue-500 origin-left"
        style={{ scaleX: spring.get() / 100 }}
        animate={{ scaleX: progress / 100 }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
