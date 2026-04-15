import { motion } from "motion/react";
import { Separator } from "@/components/ui/separator";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-medium mb-8 leading-tight">
                A Journey of <span className="italic">Sixteen Years</span> in the Heart of IT.
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I am Srihari. With over 16 years of experience across diverse global companies, I've navigated the complex IT landscape from the ground up.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                My background spans call centers, monitoring fields, and general IT services. I've mastered soft skills and technical architectures alike, earning accolades for my commitment to customer excellence.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-[1px] bg-accent" />
                  <span className="text-sm uppercase tracking-[0.2em] font-semibold text-accent">My Philosophy</span>
                </div>
                <p className="text-2xl font-heading italic text-primary/80">
                  "I feel this is the right time to start something of my own to serve people from different backgrounds. This website caters to your jobs and survival."
                </p>
              </div>
            </motion.div>
          </div>
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="p-8 bg-muted/30 border border-border/50">
                <h3 className="text-xl font-heading font-bold mb-4">Soft Skills Mastery</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Expertise in communication, conflict resolution, and customer success developed through years in high-pressure call center environments.
                </p>
              </div>
              <div className="p-8 bg-muted/30 border border-border/50">
                <h3 className="text-xl font-heading font-bold mb-4">Technical Landscape</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Deep understanding of IT infrastructure, monitoring systems, and cloud architectures (Azure & VMware).
                </p>
              </div>
              <div className="p-8 bg-muted/30 border border-border/50">
                <h3 className="text-xl font-heading font-bold mb-4">Leadership & Strategy</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Proven track record as a Team Lead and Senior Consultant, managing teams and complex monitoring projects.
                </p>
              </div>
              <div className="p-8 bg-muted/30 border border-border/50">
                <h3 className="text-xl font-heading font-bold mb-4">Customer Centric</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Numerous accolades and certificates earned for exceptional service delivery and client satisfaction.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
