import { useState, useEffect } from "react";
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import logoImage from "@assets/image_1777802893751.png";

const navItems = [
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "projects" },
  { name: "Impact", id: "impact" },
  { name: "Contact", id: "contact" },
];

const SECTION_IDS = navItems.map((n) => n.id);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
      // Find which section we're in by checking each section's position
      let current = "";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-2 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "top-0" : "top-0"
        }`}
      >
        <div
          className={`mx-2 sm:mx-4 lg:mx-auto lg:max-w-5xl rounded-2xl transition-all duration-300 ${
            isScrolled
              ? "bg-background/80 dark:bg-background/85 backdrop-blur-2xl border border-border/60 shadow-lg shadow-black/10"
              : "bg-transparent"
          }`}
        >
          <div className="px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
            {/* Logo */}
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 min-h-0"
              style={{ minHeight: "unset" }}
            >
              <img src={logoImage} alt="Sahil Ladva logo" className="h-8 w-auto object-contain" />
            </motion.button>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200 min-h-0 ${
                      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={{ minHeight: "unset" }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-primary/10 rounded-lg"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{item.name}</span>
                  </button>
                );
              })}

              <div className="w-px h-4 bg-border mx-2" />

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full h-8 w-8 hover:bg-primary/10 hover:text-primary"
                style={{ minHeight: "unset" }}
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </nav>

            {/* Mobile controls */}
            <div className="flex items-center gap-1 md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="h-9 w-9 rounded-full"
                style={{ minHeight: "unset" }}
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="h-9 w-9 rounded-full"
                style={{ minHeight: "unset" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen
                    ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="h-5 w-5" /></motion.div>
                    : <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><Menu className="h-5 w-5" /></motion.div>
                  }
                </AnimatePresence>
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mx-2 mt-1 rounded-2xl bg-card/95 backdrop-blur-2xl border border-border shadow-xl md:hidden overflow-hidden"
            >
              <ul className="flex flex-col py-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.name}>
                      <button
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full text-left px-5 py-3.5 text-base font-medium transition-colors ${
                          isActive
                            ? "text-primary bg-primary/8"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                        style={{ minHeight: "unset" }}
                      >
                        {item.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
