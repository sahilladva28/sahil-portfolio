import { motion } from "framer-motion";
import { Code2, Database, Layout, CheckCircle2 } from "lucide-react";

const certs = [
  {
    title: "Python Programming",
    issuer: "Certification",
    icon: Code2,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "hover:border-cyan-400/35",
    glow: "hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]",
  },
  {
    title: "Java Programming",
    issuer: "Certification",
    icon: Code2,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "hover:border-violet-400/35",
    glow: "hover:shadow-[0_0_30px_rgba(167,139,250,0.12)]",
  },
  {
    title: "C Programming & SQL",
    issuer: "Certification",
    icon: Database,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "hover:border-emerald-400/35",
    glow: "hover:shadow-[0_0_30px_rgba(52,211,153,0.12)]",
  },
  {
    title: "Figma for UI/UX Design",
    issuer: "Certification",
    icon: Layout,
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "hover:border-rose-400/35",
    glow: "hover:shadow-[0_0_30px_rgba(251,113,133,0.12)]",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-8 scroll-mt-24">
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
            Certifications
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Credentials &amp; <span className="gradient-text">Badges</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.09 }}
                whileHover={{ y: -6 }}
                className={`group bg-card border border-border ${cert.border} ${cert.glow} rounded-2xl p-6 flex flex-col items-center gap-5 transition-all duration-300 cursor-default relative overflow-hidden text-center`}
              >
                <div className={`absolute inset-0 ${cert.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className={`relative z-10 w-14 h-14 rounded-2xl ${cert.bg} border border-border flex items-center justify-center ${cert.color} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6" />
                </div>

                <div className="relative z-10 space-y-2">
                  <h3 className="font-semibold text-foreground font-heading leading-snug">{cert.title}</h3>
                  <div className={`inline-flex items-center gap-1.5 text-xs font-medium ${cert.color}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Certified
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
