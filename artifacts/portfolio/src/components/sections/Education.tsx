import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="space-y-12"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4 flex items-center gap-4">
            <span className="w-8 h-1 bg-primary rounded-full"></span>
            Education
          </h2>
        </div>

        <div className="bg-card border border-border p-8 rounded-2xl relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary shrink-0">
              <GraduationCap className="w-8 h-8" />
            </div>
            
            <div className="flex-1 space-y-2">
              <h3 className="text-2xl font-bold font-heading text-foreground">B.Tech in Computer Engineering</h3>
              <p className="text-lg text-muted-foreground font-medium">Shah & Anchor Kutchhi Engineering College</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                <span className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  Dec 2021 – June 2025
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  CGPA: 8.34/10
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
