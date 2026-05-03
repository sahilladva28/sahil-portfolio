import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Hero() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex flex-col justify-center min-h-[90vh]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      <div className="absolute inset-0 -z-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-20 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      
      <div className="space-y-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Available for opportunities
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-heading tracking-tighter text-foreground">
            Sahil Ladva<span className="text-primary">.</span>
          </h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xl md:text-2xl text-muted-foreground font-medium">
            <span className="text-foreground">Data Engineer & Analyst</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
            <span>Full-Stack Developer</span>
            <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-muted-foreground/50"></span>
            <span className="flex items-center gap-1.5 text-base">
              Mumbai, India
            </span>
          </div>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-muted-foreground leading-relaxed"
        >
          Building real-time data systems, analytics dashboards, and secure digital products. Turning raw data into actionable business decisions.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-4 pt-4"
        >
          <Button size="lg" className="h-12 px-8 text-base font-semibold group rounded-full" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold rounded-full bg-background/50 backdrop-blur-sm hover:bg-muted/50" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Contact Me
          </Button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-12 space-y-4"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">Core Stack</p>
          <div className="flex flex-wrap gap-2">
            {["Data Engineering", "Data Analytics", "SQL", "Python", "Power BI", "Real-Time Dashboards"].map((skill) => (
              <Badge key={skill} variant="secondary" className="px-3 py-1.5 text-sm bg-secondary/50 hover:bg-secondary/80 transition-colors backdrop-blur-sm border-white/5">
                {skill}
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
