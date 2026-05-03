import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";

const sections = [
  { id: "hero", label: "Top" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "impact", label: "Impact" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2.5 items-center">
      {sections.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <div
            key={id}
            className="relative flex items-center justify-end gap-2"
            onMouseEnter={() => setHovered(id)}
            onMouseLeave={() => setHovered(null)}
          >
            <AnimatePresence>
              {hovered === id && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.15 }}
                  className="text-xs font-medium text-foreground bg-card/95 border border-border px-2.5 py-1 rounded-lg shadow-lg whitespace-nowrap backdrop-blur-sm"
                >
                  {label}
                </motion.span>
              )}
            </AnimatePresence>

            <button
              onClick={() => id === "hero" ? window.scrollTo({ top: 0, behavior: "smooth" }) : scrollToSection(id)}
              aria-label={`Go to ${label}`}
              className="relative flex items-center justify-center w-5 h-5"
              style={{ touchAction: "manipulation" }}
            >
              <motion.span
                animate={{
                  width: isActive ? 10 : 6,
                  height: isActive ? 10 : 6,
                  backgroundColor: isActive ? "hsl(var(--primary))" : "hsl(var(--muted-foreground) / 0.35)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="rounded-full block"
              />
              {isActive && (
                <motion.span
                  layoutId="sidenav-ring"
                  className="absolute inset-0 rounded-full border border-primary/50"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}
