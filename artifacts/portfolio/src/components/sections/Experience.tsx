import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 scroll-mt-20">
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
            Experience
          </h2>
        </div>

        <div className="relative pl-8 md:pl-0">
          <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-px bg-border -translate-x-1/2"></div>
          <div className="md:hidden absolute left-0 top-0 bottom-0 w-px bg-border ml-3"></div>

          {/* Single Experience Item for now */}
          <div className="relative mb-12">
            <div className="hidden md:flex absolute left-[50%] -translate-x-1/2 top-1 w-10 h-10 bg-background border-2 border-primary rounded-full items-center justify-center z-10 text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]">
              <Briefcase className="w-4 h-4" />
            </div>
            
            <div className="md:hidden absolute left-0 -ml-2 top-1 w-10 h-10 bg-background border-2 border-primary rounded-full flex items-center justify-center z-10 text-primary shadow-[0_0_15px_rgba(var(--primary),0.3)]">
              <Briefcase className="w-4 h-4" />
            </div>

            <div className="md:w-[calc(50%-3rem)] md:ml-auto space-y-6">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-card border border-border p-6 rounded-2xl relative"
              >
                {/* Arrow pointer */}
                <div className="hidden md:block absolute top-5 -left-3 w-6 h-6 bg-card border-l border-b border-border rotate-45"></div>
                <div className="md:hidden absolute top-5 -left-3 w-6 h-6 bg-card border-l border-b border-border rotate-45"></div>

                <div className="flex flex-col gap-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-primary font-medium">
                    <Calendar className="w-4 h-4" />
                    <span>Jan 2026 – Present</span>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-foreground">Data Analyst</h3>
                  <p className="text-lg text-muted-foreground font-medium">Real-Time Data Systems @ Genoa Sales LLP</p>
                  <p className="text-sm text-muted-foreground">Mumbai, India</p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Key Achievements</h4>
                  <ul className="space-y-3">
                    {[
                      "Built real-time dashboards using Supabase, TallyPrime, and Hex to monitor live financial and operational data",
                      "Developed price validation and anomaly detection system — identified discrepancies worth ₹5,00,000+ enabling revenue recovery",
                      "Designed real-time warehouse tracking system (rack-level product movement) — reduced backend processing by 30–60 minutes daily",
                      "Created overdue payment dashboard (30/60/90-day client buckets) — improved collection efficiency",
                      "Conducted large-scale data audit and reconciliation — improved data accuracy",
                      "Built sales performance dashboards to analyze reward-based strategies"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
