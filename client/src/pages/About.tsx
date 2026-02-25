import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 text-[#624a41]">
              About metaworks collective
            </h1>
            <p className="text-xl text-foreground/80 leading-relaxed mb-6">
              metaworks collective was founded on a simple premise: brilliant strategy means nothing without a culture capable of executing it.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              We are a specialized consulting firm serving mid-market and enterprise organizations. Our partners bring decades of combined experience in organizational psychology, operational excellence, and executive leadership.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="h-[500px] rounded-3xl overflow-hidden shadow-xl"
          >
            {/* modern office architecture staircase bright */}
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=1000&fit=crop" 
              alt="metaworks collective office environment" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="bg-white rounded-3xl p-12 md:p-20 shadow-sm border border-border">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12 text-center text-[#624a41]">Our Core Principles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Radical Candor",
                desc: "We don't tell leaders what they want to hear. We tell them what they need to hear to move the needle."
              },
              {
                title: "Systems over Symptoms",
                desc: "We don't apply band-aids to immediate problems. We diagnose and re-engineer the underlying systems."
              },
              {
                title: "Measurable Impact",
                desc: "Culture isn't just a feeling; it's a measurable driver of performance. We tie every intervention to business outcomes."
              }
            ].map((principle, idx) => (
              <div key={idx} className="flex flex-col">
                <div className="text-4xl font-display font-bold text-secondary/30 mb-4">0{idx + 1}</div>
                <h3 className="text-xl font-bold text-[#624a41] mb-3">{principle.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
