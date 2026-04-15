import { motion } from "motion/react";
import { Award, CheckCircle2, Star, TrendingUp, ShieldCheck, Zap } from "lucide-react";

export default function Achievements() {
  const achievements = [
    {
      title: "100% in Versant",
      description: "Perfect score in the prestigious communication test for call centers.",
      icon: Star,
      category: "Communication"
    },
    {
      title: "VMware Certified",
      description: "Basic certifications in Data, Cloud, and Mobile technologies.",
      icon: ShieldCheck,
      category: "Technical"
    },
    {
      title: "Azure Architect",
      description: "Cleared the Azure Solution Architect course from Microsoft.",
      icon: Zap,
      category: "Cloud"
    },
    {
      title: "Rapid Promotion",
      description: "Promoted to Senior Consultant and Team Lead roles in record time.",
      icon: TrendingUp,
      category: "Leadership"
    },
    {
      title: "Splash Award",
      description: "Recognized with the Splash Award for outstanding quarterly performance.",
      icon: Award,
      category: "Excellence"
    },
    {
      title: "Performance Bonuses",
      description: "Multiple bonuses received for consistent high-level delivery.",
      icon: CheckCircle2,
      category: "Recognition"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-[#1e293b] text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-accent text-xs font-bold uppercase tracking-[0.3em] mb-4 block"
          >
            Proven Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-6xl font-heading font-medium mb-6"
          >
            Milestones of a <span className="italic text-accent">Distinguished</span> Career.
          </motion.h2>
          <div className="w-24 h-1 bg-accent mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent/50 transition-all duration-500"
            >
              <div className="w-12 h-12 bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-accent/70 font-bold mb-2 block">
                {item.category}
              </span>
              <h3 className="text-xl font-heading font-bold mb-3">{item.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
