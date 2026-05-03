import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";

const skills = ["Data Engineering", "Data Analytics", "SQL", "Python", "Power BI", "Real-Time Dashboards"];

function AnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Grid dot pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40 dark:opacity-20" />
      {/* Radial glow top */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-primary/10 dark:bg-primary/8 blur-[120px]" />
      {/* Secondary glow */}
      <div className="absolute top-1/3 -right-40 w-[400px] h-[400px] rounded-full bg-blue-500/8 blur-[100px]" />
      <div className="absolute top-1/2 -left-40 w-[300px] h-[300px] rounded-full bg-cyan-400/6 blur-[80px]" />
      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-3 h-3 rounded-full bg-primary/60"
      />
      <motion.div
        animate={{ y: [0, 15, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-1/3 w-2 h-2 rounded-full bg-blue-400/50"
      />
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 left-1/4 w-4 h-4 rounded-full bg-primary/40"
      />
    </div>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 overflow-hidden">
      <AnimatedBackground />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8 relative z-10"
      >
        {/* Available badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/25 text-primary text-sm font-semibold backdrop-blur-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 pulse-glow" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
          </span>
          Available for opportunities
          <Sparkles className="w-3.5 h-3.5" />
        </motion.div>

        {/* Name & titles */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-heading tracking-tighter leading-none">
            <span className="gradient-text">Sahil</span>
            <br />
            <span className="text-foreground">Ladva</span>
            <span className="text-primary">.</span>
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-lg md:text-xl font-medium">
            <span className="text-foreground font-semibold">Data Engineer</span>
            <span className="w-1 h-1 rounded-full bg-primary" />
            <span className="text-foreground font-semibold">Data Analyst</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
            <span className="text-muted-foreground">Full-Stack Developer</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground/40 hidden sm:inline-block" />
            <span className="text-muted-foreground hidden sm:inline">Software Engineer</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 text-primary" />
            Mumbai, India
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p variants={itemVariants} className="max-w-2xl text-xl md:text-2xl text-muted-foreground leading-relaxed font-light">
          Building{" "}
          <span className="text-foreground font-medium">real-time data systems</span>,{" "}
          <span className="text-foreground font-medium">analytics dashboards</span>, and{" "}
          <span className="text-foreground font-medium">secure digital products</span> that turn raw data into decisions.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
          <Button
            size="lg"
            className="h-13 px-8 text-base font-semibold group rounded-full shadow-[0_0_30px_rgba(0,220,255,0.2)] hover:shadow-[0_0_40px_rgba(0,220,255,0.35)] transition-all duration-300"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1.5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-13 px-8 text-base font-semibold rounded-full bg-background/50 backdrop-blur-sm hover:bg-primary/5 hover:border-primary/40 hover:text-primary transition-all duration-300"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Me
          </Button>
        </motion.div>

        {/* Skill chips */}
        <motion.div variants={itemVariants} className="space-y-4 pt-4">
          <p className="section-label">Core Stack</p>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.08, duration: 0.4, ease: "backOut" }}
                whileHover={{ scale: 1.06, y: -2 }}
                className="px-4 py-2 text-sm font-medium rounded-full bg-card border border-border dark:border-card-border hover:border-primary/40 hover:bg-primary/8 hover:text-primary transition-all duration-200 cursor-default shadow-sm"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted-foreground/60 section-label">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
