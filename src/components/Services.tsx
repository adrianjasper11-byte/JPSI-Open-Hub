import { motion } from "motion/react";
import { Briefcase, GraduationCap, MapPin, Video, Home, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Services() {
  const services = [
    {
      title: "Job Placement Assistance",
      description: "Get a suitable job of your choice and work the way you like. I bridge the gap between your skills and industry requirements.",
      icon: Briefcase,
      features: ["Resume Optimization", "Interview Coaching", "Market Insights", "Placement Strategy"],
      color: "bg-blue-50"
    },
    {
      title: "Skill Identification",
      description: "For students and aspirants to choose their domain or stream based on their natural strengths and interests.",
      icon: GraduationCap,
      features: ["Aptitude Assessment", "Domain Selection", "Career Roadmap", "Skill Gap Analysis"],
      color: "bg-amber-50"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#fdfcfb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-heading font-medium mb-6 leading-tight">
              Strategic Opportunities for <span className="italic">Growth</span>.
            </h2>
            <p className="text-lg text-muted-foreground">
              Personalized sessions designed to answer your most critical career questions. We start with the basics and build up to your breakthrough.
            </p>
          </div>
          <div className="flex gap-4">
            <Badge variant="outline" className="px-4 py-2 rounded-none border-accent/30 text-accent">
              Zoom Sessions
            </Badge>
            <Badge variant="outline" className="px-4 py-2 rounded-none border-accent/30 text-accent">
              In-Person
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="rounded-none border-none shadow-xl overflow-hidden group">
                <div className={`h-2 ${i === 0 ? 'bg-primary' : 'bg-accent'}`} />
                <CardHeader className="p-10 pb-6">
                  <div className="w-16 h-16 bg-muted flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-3xl font-heading mb-4">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-10 pt-0">
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="bg-primary text-white p-8 sm:p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-heading mb-6 italic">Flexible Delivery & Contribution</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Sessions can be conducted on Zoom, at your home, or any suitable place you decide. My goal is to share knowledge and upgrade together.
              </p>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-3">
                  <Video className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">Zoom / Virtual</span>
                </div>
                <div className="flex items-center gap-3">
                  <Home className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">At Home</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-accent" />
                  <span className="text-sm font-medium">Your Choice</span>
                </div>
              </div>
            </div>
            <div className="p-8 border border-white/10 bg-white/5 backdrop-blur-sm">
              <HelpCircle className="w-10 h-10 text-accent mb-6" />
              <h4 className="text-xl font-heading font-bold mb-4">Contribution-Based Model</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                If you are satisfied and happy, you can contribute. If not possible, it can be free. My priority is your growth and survival in the industry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
