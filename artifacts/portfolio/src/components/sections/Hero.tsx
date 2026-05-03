import { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Download, Copy, Check, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/track";
import { scrollToSection } from "@/lib/scroll";

const RESUME_URL = "https://drive.google.com/file/d/1x1mTv9e3UsI0zDYc8CQp5x4W15QV5sF9/view?usp=sharing";

function ResumeModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleOpen() {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    await trackEvent("resume_click", { email: trimmed });
    setDone(true);
    window.open(RESUME_URL, "_blank", "noopener,noreferrer");
    setTimeout(onClose, 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", damping: 22, stiffness: 320 }}
        className="relative w-full max-w-sm bg-[#0c1520] border border-white/10 rounded-2xl p-7 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-white transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">Get my Resume</h2>
            <p className="text-xs text-muted-foreground">Enter your email to open the PDF</p>
          </div>
        </div>

        {done ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-emerald-400 text-sm font-medium py-3"
          >
            <Check className="w-4 h-4" /> Opening your resume…
          </motion.div>
        ) : (
          <div className="space-y-3">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              onKeyDown={(e) => { if (e.key === "Enter") handleOpen(); }}
              autoFocus
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition"
            />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <Button
              className="w-full rounded-xl font-semibold gap-2"
              onClick={handleOpen}
            >
              <Download className="w-4 h-4" />
              Open Resume
            </Button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

const roles = [
  "Data Engineer",
  "Data Analyst",
];

const skills = ["Data Engineering", "Data Analytics", "SQL", "Python", "Power BI", "Real-Time Dashboards"];

function Typewriter({ words }: { words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const word = words[wordIndex % words.length];
    if (!word) return;
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIndex < word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, 70);
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, 40);
      } else {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words]);

  return (
    <span className="text-primary font-bold">
      {displayed}
      <span className="animate-pulse ml-0.5 inline-block w-0.5 h-[1em] bg-primary align-middle" />
    </span>
  );
}

function ParticleField() {
  const particles = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 1,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.4 + 0.1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-primary"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, opacity: p.opacity }}
          animate={{
            y: [0, -30, 0],
            opacity: [p.opacity, p.opacity * 2, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function MouseParallaxCard() {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    mouseY.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="relative hidden lg:flex flex-col gap-3 p-6 bg-card/80 border border-border rounded-2xl backdrop-blur-md shadow-xl w-72 self-start mt-8"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-blue-500/5 rounded-2xl" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-primary/60 to-transparent rounded-t-2xl" />
      <div className="relative z-10 space-y-3">
        <p className="text-xs section-label">Currently Working On</p>
        <div className="space-y-2.5">
          {[
            { label: "Sales Pipeline ETL", pct: 90, color: "bg-cyan-400" },
            { label: "Anomaly Detection Model", pct: 72, color: "bg-violet-400" },
            { label: "Overdue Payment Dashboard", pct: 55, color: "bg-emerald-400" },
          ].map(({ label, pct, color }) => (
            <div key={label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">{label}</span>
                <span className="text-foreground font-medium">{pct}%</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 pt-1 border-t border-border">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-glow" />
          <span className="text-xs text-emerald-400 font-medium">Open to new opportunities</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("sahilladva@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30 dark:opacity-15" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-blue-500/6 blur-[100px]" />
        <div className="absolute bottom-1/4 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-400/5 blur-[90px]" />
      </div>
      <ParticleField />

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-7 flex-1"
        >
          {/* Available badge */}
          <motion.div variants={itemVariants}>
            <button
              onClick={copyEmail}
              className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-semibold backdrop-blur-sm hover:bg-primary/15 transition-colors"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              Available for opportunities
              <span className="ml-1 opacity-60 group-hover:opacity-100 transition-opacity">
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              </span>
              <span className="sr-only">Click to copy email</span>
            </button>
            {copied && (
              <motion.span
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="ml-3 text-xs text-emerald-400 font-medium"
              >
                Email copied!
              </motion.span>
            )}
          </motion.div>

          {/* Name */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter leading-none">
              <span className="gradient-text">Sahil</span>
              <br />
              <span className="text-foreground">Ladva</span>
              <span className="text-primary">.</span>
            </h1>

            {/* Typewriter roles */}
            <div className="text-xl md:text-2xl font-medium flex flex-wrap items-center gap-2">
              <Typewriter words={roles} />
              <span className="text-muted-foreground hidden sm:inline">· Mumbai, India</span>
            </div>
            <div className="flex items-center gap-1.5 text-muted-foreground text-sm sm:hidden">
              <MapPin className="w-4 h-4 text-primary" />
              Mumbai, India
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Building{" "}
            <span className="text-foreground font-medium">real-time data systems</span>,{" "}
            <span className="text-foreground font-medium">analytics dashboards</span>, and{" "}
            <span className="text-foreground font-medium">secure digital products</span> that turn raw data into decisions.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-12 px-8 text-base font-semibold group rounded-full shadow-[0_0_30px_rgba(0,220,255,0.2)] hover:shadow-[0_0_50px_rgba(0,220,255,0.35)] transition-all duration-300"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold rounded-full bg-background/50 backdrop-blur-sm hover:bg-primary/5 hover:border-primary/40 hover:text-primary transition-all duration-300"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Contact Me
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="h-12 px-6 text-base font-semibold rounded-full hover:bg-muted/60 transition-all duration-300 gap-2"
              onClick={() => setResumeOpen(true)}
            >
              <Download className="w-4 h-4" />
              Resume
            </Button>
          </motion.div>

          {/* Skill chips */}
          <motion.div variants={itemVariants} className="space-y-3 pt-2">
            <p className="section-label">Core Stack</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.08, duration: 0.4, ease: "backOut" }}
                  whileHover={{ scale: 1.07, y: -2 }}
                  className="px-4 py-1.5 text-sm font-medium rounded-full bg-card border border-border hover:border-primary/40 hover:bg-primary/8 hover:text-primary transition-all duration-200 cursor-default shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Mouse parallax card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <MouseParallaxCard />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] text-muted-foreground/50 uppercase tracking-[0.2em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-primary/60 to-transparent"
        />
      </motion.div>

      <AnimatePresence>
        {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}
      </AnimatePresence>
    </section>
  );
}
