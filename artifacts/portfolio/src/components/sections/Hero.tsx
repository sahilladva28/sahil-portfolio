import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Download, Copy, Check, X, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/track";
import { scrollToSection } from "@/lib/scroll";
import paperTexture from "@assets/image_1777801332580.png";

const RESUME_URL = "https://drive.google.com/file/d/1x1mTv9e3UsI0zDYc8CQp5x4W15QV5sF9/view?usp=sharing";

function ResumeModal({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleOpen() {
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setLoading(true);
    const saved = await trackEvent("resume_click", { email: trimmed });
    setLoading(false);
    if (!saved) {
      setError("Could not save your email. Please try again.");
      return;
    }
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
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: "spring", damping: 22, stiffness: 320 }}
        className="relative w-full max-w-sm bg-[#0c1520] border border-white/10 rounded-2xl p-7 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-white transition">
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
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-emerald-400 text-sm font-medium py-3">
            <Check className="w-4 h-4" /> Opening your resume…
          </motion.div>
        ) : (
          <div className="space-y-3">
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleOpen();
              }}
              autoFocus
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:bg-white/8 transition"
            />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <Button className="w-full rounded-xl font-semibold gap-2" onClick={handleOpen} disabled={loading}>
              <Download className="w-4 h-4" />
              {loading ? "Saving..." : "Open Resume"}
            </Button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

const roles = ["Data Engineer", "Data Analyst"];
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
  const particles = Array.from({ length: 18 }, (_, i) => i);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [0.5, 1, 0.5],
            y: [0, -120 - i * 2, -240 - i * 4],
            x: [0, (i % 2 === 0 ? 1 : -1) * (30 + i * 2), 0],
          }}
          transition={{ duration: 8 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          className="absolute left-[10%] bottom-[10%] w-1 h-1 rounded-full bg-primary/40"
          style={{ left: `${5 + (i * 7) % 90}%`, bottom: `${5 + (i * 11) % 25}%` }}
        />
      ))}
    </div>
  );
}

function FloatingCard() {
  return (
    <motion.div className="relative w-full max-w-[340px] rounded-2xl border border-white/10 bg-card/70 backdrop-blur-md p-6 shadow-2xl" whileHover={{ y: -4 }}>
      <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">Currently Working On</p>
      <div className="space-y-4">
        {[
          { label: "Sales Pipeline ETL", value: 90 },
          { label: "Anomaly Detection Model", value: 72 },
          { label: "Overdue Payment Dashboard", value: 55 },
        ].map((item, idx) => (
          <div key={item.label}>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="text-muted-foreground">{item.label}</span>
              <span className="text-foreground font-medium">{item.value}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.value}%` }}
                transition={{ duration: 1.2, delay: 0.3 + idx * 0.15 }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-primary to-emerald-400"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 text-sm text-emerald-400 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-glow" /> Open to new opportunities
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  const copyEmail = () => {
    navigator.clipboard.writeText("sahilladva@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65 } } };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30 dark:opacity-15" />
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-primary/8 blur-[140px]" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-blue-500/6 blur-[100px]" />
        <div className="absolute bottom-1/4 -left-40 w-[400px] h-[400px] rounded-full bg-cyan-400/5 blur-[90px]" />
      </div>
      <ParticleField />

      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-7 flex-1">
          <motion.div variants={itemVariants}>
            <button onClick={copyEmail} className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-semibold backdrop-blur-sm hover:bg-primary/15 transition-colors">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
              </span>
              Available for opportunities
              <span className="ml-1 opacity-60 group-hover:opacity-100 transition-opacity">{copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}</span>
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3 max-w-5xl">
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.5rem] font-black leading-[0.9] tracking-tight text-balance">
              <span className="block gradient-text">Sahil</span>
              <span className="block text-foreground">Ladva.</span>
            </h1>
            <div className="flex items-center gap-3 text-xl sm:text-2xl md:text-3xl text-muted-foreground font-medium">
              <Typewriter words={roles} />
              <span className="opacity-60">•</span>
              <span>Mumbai, India</span>
            </div>
          </motion.div>

          <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Building <span className="text-foreground font-medium">real-time data systems</span>, <span className="text-foreground font-medium">analytics dashboards</span>, and <span className="text-foreground font-medium">secure digital products</span> that turn raw data into decisions.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
            <Button size="lg" className="h-12 px-8 text-base font-semibold group rounded-full shadow-[0_0_30px_rgba(0,220,255,0.2)] hover:shadow-[0_0_50px_rgba(0,220,255,0.35)] transition-all duration-300" onClick={() => scrollToSection("projects") }>
              View Projects
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold rounded-full bg-background/50 backdrop-blur-sm hover:bg-primary/5 hover:border-primary/40 hover:text-primary transition-all duration-300" onClick={() => scrollToSection("contact") }>
              Contact Me
            </Button>
            <Button size="lg" variant="ghost" className="h-12 px-6 text-base font-semibold rounded-full hover:bg-muted/60 transition-all duration-300 gap-2" onClick={() => setResumeOpen(true)}>
              <Download className="w-4 h-4" />
              Resume
            </Button>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3 pt-2">
            <p className="section-label">Core Stack</p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, i) => (
                <motion.span key={skill} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 + i * 0.08, duration: 0.4, ease: "easeOut" }} whileHover={{ scale: 1.07, y: -2 }} className="px-4 py-1.5 text-sm font-medium rounded-full bg-card border border-border hover:border-primary/40 hover:bg-primary/8 hover:text-primary transition-all duration-200 cursor-default shadow-sm">
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={itemVariants} className="hidden xl:flex flex-col items-end pt-8 gap-5" style={{ perspective: 1200 }} onMouseMove={(e) => {
          const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
          mouseX.set(e.clientX - rect.left - rect.width / 2);
          mouseY.set(e.clientY - rect.top - rect.height / 2);
        }}>
          <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-primary/10 blur-2xl translate-y-6 scale-95" />
            <motion.div className="relative rounded-[2rem] border border-border/60 bg-transparent backdrop-blur-xl p-5 shadow-2xl max-w-[360px] overflow-hidden" whileHover={{ y: -6 }}>
              <div className="absolute inset-0 bg-cover bg-center opacity-100" style={{ backgroundImage: `url(${paperTexture})` }} />
              <div className="absolute inset-0 bg-gradient-to-br from-white/35 via-white/12 to-white/5 dark:from-background/20 dark:via-background/10 dark:to-background/0" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-400/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5" /> Available for opportunities
                  </div>
                  <div className="text-xs text-muted-foreground">Updated today</div>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-3 text-slate-600 dark:text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" /> Mumbai, India
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-muted-foreground">
                    <Check className="w-4 h-4 text-primary" /> Data Engineering + Analytics
                  </div>
                  <div className="flex items-center gap-3 text-slate-600 dark:text-muted-foreground">
                    <Sparkles className="w-4 h-4 text-primary" /> Premium portfolio with visitor tracking
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
          <FloatingCard />
        </motion.div>
      </div>

      <motion.div variants={itemVariants} className="mt-16 flex justify-center">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} className="w-px h-8 bg-gradient-to-b from-primary/60 to-transparent" />
      </motion.div>

      <AnimatePresence>{resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}</AnimatePresence>
    </section>
  );
}
