import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-14"
      >
        <div className="space-y-4">
          <p className="section-label flex items-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Education
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Academic <span className="gradient-text">Foundation</span>
          </h2>
        </div>

        <motion.div
          whileHover={{ y: -4 }}
          className="group relative bg-card border border-border hover:border-primary/35 rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,220,255,0.10)]"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-primary/60 to-transparent" />

          {/* Grid pattern background */}
          <div className="absolute inset-0 grid-pattern opacity-30 dark:opacity-15" />

          <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center">
            {/* Icon */}
            <div className="w-18 h-18 w-[72px] h-[72px] bg-primary/10 border border-primary/20 rounded-2xl flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(0,220,255,0.15)]">
              <GraduationCap className="w-9 h-9" />
            </div>

            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold font-heading text-foreground">
                  B.Tech in Computer Engineering
                </h3>
                <p className="text-lg text-primary font-semibold mt-1">
                  Shah &amp; Anchor Kutchhi Engineering College
                </p>
                <p className="text-muted-foreground text-sm mt-0.5">Mumbai, India</p>
              </div>

              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-background/60 border border-border text-sm">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-foreground font-medium">Dec 2021 – June 2025</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-sm">
                  <Award className="w-4 h-4 text-primary" />
                  <span className="text-primary font-bold">CGPA: 8.34 / 10</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
