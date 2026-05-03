import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send, CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/track";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: "sahilladva@gmail.com",
    href: "mailto:sahilladva@gmail.com",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "hover:border-cyan-400/30",
    glow: "hover:shadow-[0_0_20px_rgba(34,211,238,0.12)]",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sahil Ladva",
    href: "https://www.linkedin.com/in/sahil-ladva/",
    color: "text-[#0A66C2]",
    bg: "bg-[#0A66C2]/10",
    border: "hover:border-[#0A66C2]/30",
    glow: "hover:shadow-[0_0_20px_rgba(10,102,194,0.12)]",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@sahilladva",
    href: "https://github.com/sahilladva",
    color: "text-foreground",
    bg: "bg-foreground/8",
    border: "hover:border-foreground/20",
    glow: "hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]",
  },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    trackEvent("contact_submit", { name: form.name, email: form.email, message: form.message });
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-8 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-14"
      >
        {/* Header */}
        <div className="space-y-4 text-center">
          <p className="section-label flex items-center justify-center gap-2">
            <span className="inline-block w-6 h-px bg-primary" />
            Contact
            <span className="inline-block w-6 h-px bg-primary" />
          </p>
          <h2 className="text-4xl md:text-5xl font-bold font-heading">
            Let's <span className="gradient-text">Build Together</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Let's build data products, dashboards, and systems that create real business impact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Links */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="relative bg-card border border-border rounded-2xl p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/6 to-transparent" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-primary/50 to-transparent" />

              <div className="relative z-10 space-y-6">
                <div>
                  <h3 className="text-xl font-bold font-heading mb-1">Let's connect</h3>
                  <p className="text-sm text-muted-foreground">
                    Open to new opportunities, collaborations, and interesting data challenges.
                  </p>
                </div>

                <div className="space-y-3">
                  {links.map(({ icon: Icon, label, value, href, color, bg, border, glow }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className={`group flex items-center gap-4 p-4 rounded-xl border border-transparent ${border} ${glow} hover:bg-card/80 transition-all duration-200`}
                    >
                      <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground font-medium">{label}</p>
                        <p className="text-foreground font-semibold text-sm">{value}</p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Availability badge */}
                <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-500/8 border border-emerald-500/20">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 pulse-glow shrink-0" />
                  <p className="text-sm text-emerald-400 font-medium">Currently open to full-time roles &amp; freelance projects</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative bg-card border border-border rounded-2xl p-8 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />

            <div className="relative z-10">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center gap-4 text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm">I'll get back to you as soon as possible.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Name</label>
                    <Input
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="bg-background/50 border-border focus-visible:ring-primary h-11 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input
                      type="email"
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="bg-background/50 border-border focus-visible:ring-primary h-11 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Message</label>
                    <Textarea
                      placeholder="Tell me about the opportunity or project..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="bg-background/50 border-border focus-visible:ring-primary min-h-[140px] resize-none rounded-xl"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 font-semibold group rounded-xl shadow-[0_0_20px_rgba(0,220,255,0.15)] hover:shadow-[0_0_30px_rgba(0,220,255,0.3)] transition-all duration-300"
                  >
                    Send Message
                    <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
