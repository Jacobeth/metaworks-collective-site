import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Services() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-[#624a41]">Our Services</h1>
          <p className="text-xl text-foreground/80 leading-relaxed">
            We offer specialized consulting services designed to bridge the gap between ambitious strategy and flawless execution at metaworks collective.
          </p>
        </div>

        <div className="space-y-24">
          {/* Service 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">Core Offering</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Leadership & Team Intensives</h2>
              <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                High-stakes offsites and structured team coaching designed for executive teams that need to break through plateaued performance, resolve underlying conflicts, and align aggressively on future vision.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'Strategic Alignment Workshops', 
                  'Conflict Resolution & Trust Building', 
                  'Executive Coaching & Integration',
                  'Cross-functional Team Diagnostics'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-[#624a41]">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link href="/contact">
                <Button className="bg-primary hover:bg-[#624a41] text-white rounded-full px-8 py-6">
                  Inquire about Intensives
                </Button>
              </Link>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative"
            >
              {/* professional leadership training whiteboard presentation */}
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=1000&fit=crop" 
                alt="Leadership team training" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#624a41]/80 to-transparent"></div>
            </motion.div>
          </div>

          {/* Service 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[400px] lg:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative"
            >
              {/* business strategy planning session office */}
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=1000&fit=crop" 
                alt="Strategy planning" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">Signature Program</div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Culture Reset & Execution System</h2>
              <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
                A rigorous, multi-month engagement that fundamentally upgrades how your company operates. We install a new cultural operating system paired with strict execution cadences to ensure sustained results.
              </p>
              
              <ul className="space-y-4 mb-8">
                {[
                  'Organizational Culture Assessment', 
                  'Values & Behaviors Codification', 
                  'Goal-setting Cadence Installation (OKRs)',
                  'Managerial Training & Rollout'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 font-medium text-[#624a41]">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link href="/contact">
                <Button variant="outline" className="border-primary text-primary hover:bg-[#624a41] hover:border-[#624a41] hover:text-white rounded-full px-8 py-6 transition-all">
                  Discuss a System Reset
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-32">
        <div className="bg-[#624a41] rounded-[2rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/40 via-transparent to-transparent"></div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 relative z-10 text-white">Not sure where to start?</h2>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto relative z-10">
            Every organization's challenges are unique. We offer a complimentary diagnostic call to identify your primary friction points.
          </p>
          <Link href="/contact" className="relative z-10">
            <Button className="bg-white text-[#624a41] hover:bg-[#624a41] hover:text-white rounded-full px-10 py-7 text-lg shadow-xl hover:shadow-2xl transition-all">
              Book a Diagnostic Call
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
