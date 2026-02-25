import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Compass, Users, Target, Activity, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  return (
    <div className="min-h-screen hero-gradient">
      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-[#904a51] text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              Strategic Consulting Partners
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-6 text-balance text-[#624a41]">
              Transform your <span className="text-primary italic">Culture</span>.<br />
              Master your <span className="text-secondary italic">Execution</span>.
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed">
              We partner with forward-thinking leaders to reset organizational culture and build execution systems that drive measurable impact.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="w-full sm:w-auto bg-primary hover:bg-[#624a41] text-white px-8 py-6 rounded-full text-lg shadow-lg hover:shadow-xl transition-all">
                  Start the Conversation
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-[#624a41]/20 hover:border-primary hover:text-primary text-foreground px-8 py-6 rounded-full text-lg transition-all">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block h-[600px] w-full rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-[#624a41]/20 mix-blend-multiply z-10 rounded-[2rem]"></div>
            {/* corporate business meeting professional team discussion */}
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&h=1200&fit=crop" 
              alt="Team strategy session" 
              className="w-full h-full object-cover rounded-[2rem]"
            />
            
            {/* Floating UI Elements for depth */}
            <div className="absolute bottom-10 -left-6 z-20 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-xl border border-white max-w-xs">
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-primary">
                  <Activity size={20} />
                </div>
                <h4 className="font-display font-semibold text-[#624a41]">Execution Velocity</h4>
              </div>
              <p className="text-sm text-foreground/70">+40% acceleration in strategic initiatives</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Services Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Our Expertise</h2>
            <p className="text-lg text-foreground/70">Specialized interventions designed for high-stakes organizational transitions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-background rounded-3xl p-10 md:p-12 border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                <Users size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4">Leadership & Team Intensives</h3>
              <p className="text-foreground/70 mb-8 leading-relaxed">
                Immersive offsites and ongoing coaching designed to break down silos, align executive vision, and foster high-trust environments necessary for scaling.
              </p>
              <ul className="space-y-3 mb-8">
                {['Executive alignment workshops', 'Trust & psychological safety building', 'Cross-functional collaboration repair'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-foreground/80">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-[#624a41] transition-colors">
                Learn more <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div 
              whileHover={{ y: -8 }}
              className="bg-[#624a41] rounded-3xl p-10 md:p-12 shadow-sm hover:shadow-xl hover:shadow-[#624a41]/20 transition-all duration-300 group text-white relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform relative z-10">
                <Compass size={32} />
              </div>
              <h3 className="text-2xl md:text-3xl font-display font-semibold mb-4 relative z-10">Culture Reset & Execution System</h3>
              <p className="text-white/70 mb-8 leading-relaxed relative z-10">
                A holistic transformation framework that redefines organizational norms while installing rigorous operational cadences to ensure strategy becomes reality.
              </p>
              <ul className="space-y-3 mb-8 relative z-10">
                {['Cultural diagnostics & baseline', 'Operational rhythm installation', 'Accountability frameworks'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/services" className="inline-flex items-center gap-2 text-white font-semibold hover:text-secondary transition-colors relative z-10">
                Learn more <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Our Signature Methodology</h2>
            <p className="text-lg text-foreground/70">The 4-phase Culture Reset & Execution System.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 lg:gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-[4.5rem] left-[10%] right-[10%] h-0.5 bg-border z-0"></div>

            {[
              { phase: "01", title: "Diagnose", icon: Target, desc: "Deep-dive qualitative and quantitative assessment to uncover cultural blockers." },
              { phase: "02", title: "Leadership Alignment", icon: Users, desc: "Ensuring the executive team owns the new standard and speaks with one voice." },
              { phase: "03", title: "Team Rollout", icon: Compass, desc: "Cascading the culture and execution framework through middle management." },
              { phase: "04", title: "Reinforce & Measure", icon: Activity, desc: "Installing KPIs and operational rhythms to make the change permanent." }
            ].map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-36 h-36 rounded-full bg-white shadow-xl shadow-[#624a41]/5 border-4 border-background flex flex-col items-center justify-center mb-6 text-primary group hover:border-secondary transition-colors duration-300">
                  <step.icon size={32} className="mb-2" />
                  <span className="font-display font-bold text-lg text-[#624a41]">Phase {step.phase}</span>
                </div>
                <h4 className="font-display font-bold text-xl mb-3">{step.title}</h4>
                <p className="text-sm text-foreground/70 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white border-t border-border">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-[#624a41]">Ready to transform your organization?</h2>
          <p className="text-xl text-foreground/70 mb-10">Let's discuss how metaworks collective can accelerate your team's execution.</p>
          <Link href="/contact">
            <Button className="bg-primary hover:bg-[#624a41] text-white px-10 py-7 rounded-full text-lg shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-[#624a41]/20 transition-all hover:-translate-y-1">
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
