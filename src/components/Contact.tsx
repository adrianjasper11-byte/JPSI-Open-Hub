import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-medium mb-8 leading-tight">
                Let's Start a <span className="italic">Conversation</span>.
              </h2>
              <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
                Ready to take the next step in your career or education? Reach out to schedule a session or ask any questions about my services.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest font-bold text-muted-foreground mb-1">Email Me</h4>
                    <p className="text-xl font-heading font-medium">sriharimska@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest font-bold text-muted-foreground mb-1">Call Me</h4>
                    <p className="text-xl font-heading font-medium">+91 9840692081</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-muted flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-widest font-bold text-muted-foreground mb-1">Location</h4>
                    <p className="text-xl font-heading font-medium">1/2/E, Thiruvalluvar Nagar Main Street, Captain Sasikumar Nagar, New, Perungalathur, Chennai, Tamil Nadu 600063</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-muted/30 border border-border"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold">First Name</label>
                  <input type="text" className="w-full bg-white border border-border p-4 focus:outline-none focus:border-accent transition-colors" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold">Last Name</label>
                  <input type="text" className="w-full bg-white border border-border p-4 focus:outline-none focus:border-accent transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold">Email Address</label>
                <input type="email" className="w-full bg-white border border-border p-4 focus:outline-none focus:border-accent transition-colors" placeholder="john@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold">Service Interested In</label>
                <select className="w-full bg-white border border-border p-4 focus:outline-none focus:border-accent transition-colors appearance-none">
                  <option>Job Placement Assistance</option>
                  <option>Skill Identification</option>
                  <option>General Consultation</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold">Your Message</label>
                <textarea rows={4} className="w-full bg-white border border-border p-4 focus:outline-none focus:border-accent transition-colors" placeholder="How can I help you?"></textarea>
              </div>
              <Button className="w-full h-14 rounded-none text-base group">
                Send Message
                <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
