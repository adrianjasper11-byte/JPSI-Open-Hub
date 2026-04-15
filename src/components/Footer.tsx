import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-12 bg-[#fdfcfb] border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-sm">
              <span className="text-primary-foreground font-heading text-xl font-bold">J</span>
            </div>
            <span className="font-heading text-xl font-semibold tracking-tight">JPSI Open Hub</span>
          </div>
          
          <div className="text-sm text-muted-foreground font-light">
            © {new Date().getFullYear()} JPSI Open Hub. All rights reserved.
          </div>
          
          <div className="flex gap-8 text-xs uppercase tracking-widest font-bold text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground/50">
            Crafted with Excellence by Srihari
          </p>
        </div>
      </div>
    </footer>
  );
}
