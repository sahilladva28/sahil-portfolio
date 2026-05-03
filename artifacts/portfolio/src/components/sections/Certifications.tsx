import { motion } from "framer-motion";
import { Award, Code2, Database, Layout } from "lucide-react";

const certs = [
  {
    title: "Python Programming",
    icon: Code2,
  },
  {
    title: "Java Programming",
    icon: Code2,
  },
  {
    title: "C Programming & SQL",
    icon: Database,
  },
  {
    title: "Figma for UI/UX Design",
    icon: Layout,
  }
];

export default function Certifications() {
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
            Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certs.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-card border border-border p-6 rounded-2xl hover:border-primary/50 hover:bg-card/80 transition-all text-center flex flex-col items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-foreground">{cert.title}</h3>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
