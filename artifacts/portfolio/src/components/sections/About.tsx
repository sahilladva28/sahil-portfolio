import { motion } from "framer-motion";
import { Database, Code2, LineChart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 scroll-mt-20">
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
            About Me
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              I am a Data Engineer and Data Analyst with deep experience in SQL, Python, ETL pipelines, real-time dashboards, data modeling, data warehousing, validation, auditing, and performance optimization.
            </p>
            <p>
              With a strong background in full-stack development and secure web applications, I bring a software engineering mindset to data problems. I don't just write queries; I build robust, scalable systems that organizations can rely on.
            </p>
            <p>
              My focus is always on translating raw, unstructured data into actionable business decisions. Whether it's identifying revenue-saving discrepancies, automating hours of manual tracking, or securing sensitive financial data, I build systems that are practical, efficient, and visually impressive.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 hover:border-primary/30 hover:bg-card/80 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground text-lg font-heading">Data Engineering</h3>
              <p className="text-sm text-muted-foreground">Architecting pipelines and reliable data infrastructure.</p>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 hover:border-primary/30 hover:bg-card/80 transition-colors group">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground text-lg font-heading">Analytics</h3>
              <p className="text-sm text-muted-foreground">Turning complex data into clear, actionable insights.</p>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl space-y-4 hover:border-primary/30 hover:bg-card/80 transition-colors group sm:col-span-2">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground text-lg font-heading">Full-Stack & Security</h3>
              <p className="text-sm text-muted-foreground">Building secure, end-to-end web applications with modern encryption standards.</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
