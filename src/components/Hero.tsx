import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#fdfcfb]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-muted/30 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-accent uppercase border border-accent/30 bg-accent/5">
                Expert Guidance • 16 Years Experience
              </span>
              <h1 className="text-4xl sm:text-6xl md:text-8xl font-heading font-medium leading-[1.1] mb-8 tracking-tight">
                Unlock Your <span className="italic text-accent">True Potential</span> in the IT Landscape.
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed font-light max-w-xl">
                JPSI Open Hub provides premium job placement assistance and skill identification for students and professionals. Guided by Srihari's extensive industry expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-none h-14 px-8 text-base group">
                  Explore Services
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-none h-14 px-8 text-base border-primary/20">
                  Read My Story
                </Button>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md ml-auto">
              <div className="absolute inset-0 border-2 border-accent/20 translate-x-6 translate-y-6 z-0" />
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop" 
                alt="Professional Portrait"
                className="relative z-10 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-8 shadow-2xl z-20 max-w-[240px]">
                <p className="font-heading text-3xl font-bold mb-1 italic">"The right time to serve is now."</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">— Srihari</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
