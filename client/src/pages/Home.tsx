import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Compass, Users, Target, Activity, CheckCircle2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoPngPath from "@assets/Logos_(1)_1772169709074.png";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } }
};

const testimonials = [
  {
    quote: "metaworks collective didn't just run a workshop — they fundamentally changed how our leadership team operates. Six months later, the culture shift is still holding.",
    name: "CEO, Regional Healthcare Network",
    detail: "Culture Reset Engagement"
  },
  {
    quote: "The clarity we gained from their diagnostic process was worth the engagement on its own. For the first time, our executive team agreed on what was actually broken.",
    name: "COO, Professional Services Firm",
    detail: "Organizational Diagnostic"
  },
  {
    quote: "I've worked with a dozen consultants over my career. The metaworks team is different — they push back, they challenge assumptions, and they stay until the work is done.",
    name: "Founder & Managing Partner, Private Equity",
    detail: "Leadership Intensive"
  },
  {
    quote: "Our execution velocity improved measurably within the first quarter. The accountability framework they installed changed our cadence completely.",
    name: "VP of Operations, Manufacturing Group",
    detail: "Execution System Rollout"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center bg-[#4a3630]">
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-24 w-full">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.18 } } }}
            className="max-w-3xl"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-10 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-[#c49099]" />
              Strategic Consulting Partners
            </motion.div>
            {/* Logo + Title row */}
            <motion.div variants={fadeUp} className="flex items-center gap-10 mb-8">
              <img
                src={logoPngPath}
                alt="metaworks collective logo"
                className="w-[500px] h-[500px] object-contain flex-shrink-0"
                style={{ mixBlendMode: "screen" }}
              />
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.08] text-white">
                Transform your Culture.<br />
                <span className="text-[#c49099]">Master your Execution.</span>
              </h1>
            </motion.div>
            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-white/70 mb-12 leading-relaxed max-w-2xl">
              We partner with forward-thinking leaders to reset organizational culture and build execution systems that drive measurable, lasting impact.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="w-full sm:w-auto bg-[#904a51] hover:bg-[#c49099] text-white px-10 py-6 rounded-full text-lg shadow-xl transition-all">
                  Start the Conversation <ArrowRight className="ml-2 inline" size={18} />
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="outline" className="w-full sm:w-auto bg-transparent border-white/30 hover:border-white text-white hover:bg-white/10 px-10 py-6 rounded-full text-lg transition-all">
                  Explore Services
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
        {/* Scroll nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs tracking-widest uppercase"
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="w-px h-10 bg-white/25"
          />
        </motion.div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="bg-[#624a41] py-14">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            { value: "150+", label: "Organizations Transformed" },
            { value: "92%", label: "Client Retention Rate" },
            { value: "40%", label: "Avg. Execution Uplift" },
            { value: "20+", label: "Years Combined Experience" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-4xl md:text-5xl font-display font-bold text-[#c49099] mb-2">{stat.value}</p>
              <p className="text-white/70 text-sm tracking-wide uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── ABOUT PREVIEW ── */}
      <section className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-[520px]"
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=1100&fit=crop"
              alt="metaworks collective"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p variants={fadeUp} className="text-[#904a51] font-semibold uppercase tracking-widest text-sm mb-4">Who We Are</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-[#624a41] mb-6 leading-tight">
              Brilliant strategy needs a culture that can execute it.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/70 leading-relaxed mb-6">
              metaworks collective was founded on a simple premise: the gap between a great plan and real results is almost always a people problem. We close that gap.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base text-foreground/60 leading-relaxed mb-10">
              Our partners bring decades of combined experience in organizational psychology, operational excellence, and executive leadership — working alongside leaders who are ready to do the hard, necessary work of real transformation.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/about">
                <Button className="bg-[#904a51] hover:bg-[#624a41] text-white px-8 py-5 rounded-full transition-all">
                  Our Story <ArrowRight className="ml-2 inline" size={16} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIAL 1 ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1800&h=900&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#904a51]/85" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <Quote size={48} className="mx-auto mb-8 text-white/30" />
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-display font-medium leading-relaxed mb-10 italic"
          >
            "{testimonials[0].quote}"
          </motion.blockquote>
          <p className="text-white font-semibold text-lg">{testimonials[0].name}</p>
          <p className="text-white/60 text-sm mt-1">{testimonials[0].detail}</p>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="text-center mb-16"
          >
            <motion.p variants={fadeUp} className="text-[#904a51] font-semibold uppercase tracking-widest text-sm mb-4">What We Do</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-[#624a41] mb-5">Specialized Interventions</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Every engagement is tailored to your organization's specific context — no off-the-shelf playbooks.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
            {[
              {
                icon: Users,
                title: "Leadership & Team Intensives",
                desc: "Immersive offsites and coaching designed to align executive vision, break down silos, and build the high-trust environments needed to scale."
              },
              {
                icon: Compass,
                title: "Culture Reset Framework",
                desc: "A holistic transformation that redefines organizational norms while installing the operational cadences to make strategy a reality."
              },
              {
                icon: Target,
                title: "Execution Systems",
                desc: "Accountability structures, KPI design, and operational rhythms that turn your strategic plan into consistent, measurable results."
              }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-background rounded-3xl p-10 border border-border hover:border-[#904a51]/30 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#904a51]/10 flex items-center justify-center text-[#904a51] mb-7 group-hover:scale-110 transition-transform">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-display font-bold text-[#624a41] mb-4">{service.title}</h3>
                <p className="text-foreground/70 leading-relaxed text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/services">
              <Button className="bg-[#904a51] hover:bg-[#624a41] text-white px-10 py-5 rounded-full text-base transition-all">
                View All Services <ArrowRight className="ml-2 inline" size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── METHODOLOGY ── */}
      <section className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="text-center mb-20"
          >
            <motion.p variants={fadeUp} className="text-[#904a51] font-semibold uppercase tracking-widest text-sm mb-4">How We Work</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-[#624a41] mb-5">Our Signature Methodology</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/70 max-w-2xl mx-auto">The 4-phase Culture Reset & Execution System — built for lasting change, not temporary momentum.</motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { phase: "01", title: "Diagnose", icon: Target, desc: "Deep-dive qualitative and quantitative assessment to uncover the cultural blockers and execution gaps unique to your organization." },
              { phase: "02", title: "Leadership Alignment", icon: Users, desc: "Ensuring your executive team owns the new standard, speaks with one voice, and models the behaviors they expect from everyone else." },
              { phase: "03", title: "Team Rollout", icon: Compass, desc: "Cascading the culture and execution framework through middle management and into the frontline — where culture actually lives." },
              { phase: "04", title: "Reinforce & Measure", icon: Activity, desc: "Installing KPIs, operational rhythms, and accountability structures to make the change permanent rather than a peak-and-fade event." }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8 items-start bg-white rounded-3xl p-10 border border-border hover:shadow-lg transition-all"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-[#904a51]/10 flex items-center justify-center text-[#904a51]">
                  <step.icon size={28} />
                </div>
                <div>
                  <p className="text-[#c49099] font-bold text-sm uppercase tracking-widest mb-1">Phase {step.phase}</p>
                  <h3 className="text-xl font-display font-bold text-[#624a41] mb-3">{step.title}</h3>
                  <p className="text-foreground/70 leading-relaxed text-sm">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL 2 ── */}
      <section className="py-20 bg-[#fbf6f4] border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
          {[testimonials[1], testimonials[2]].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-3xl p-10 border border-border shadow-sm"
            >
              <Quote size={32} className="text-[#c49099] mb-6" />
              <p className="text-foreground/80 text-lg leading-relaxed italic mb-8">"{t.quote}"</p>
              <div>
                <p className="font-bold text-[#624a41]">{t.name}</p>
                <p className="text-sm text-foreground/50 mt-1">{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FACILITATORS PREVIEW ── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p variants={fadeUp} className="text-[#904a51] font-semibold uppercase tracking-widest text-sm mb-4">The Team</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-[#624a41] mb-6 leading-tight">
              Practitioners who have done the work themselves.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/70 leading-relaxed mb-6">
              Our facilitators aren't theorists — they're seasoned leaders who have navigated the same pressures, tensions, and turning points you're facing now.
            </motion.p>
            <motion.p variants={fadeUp} className="text-base text-foreground/60 leading-relaxed mb-10">
              Each brings a distinct discipline: organizational psychology, executive coaching, and change management — working together to address every dimension of your challenge.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/facilitators">
                <Button className="bg-[#904a51] hover:bg-[#624a41] text-white px-8 py-5 rounded-full transition-all">
                  Meet the Facilitators <ArrowRight className="ml-2 inline" size={16} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="rounded-3xl overflow-hidden h-64 shadow-lg">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop" alt="Facilitator" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden h-64 shadow-lg mt-8">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" alt="Facilitator" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl overflow-hidden h-64 shadow-lg -mt-8 col-span-1">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop" alt="Facilitator" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-3xl bg-[#624a41] h-64 flex items-center justify-center p-8 mt-8">
              <p className="text-white font-display font-bold text-2xl leading-tight text-center">
                3 disciplines.<br/>1 outcome.<br/><span className="text-[#c49099]">Real change.</span>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIAL 3 ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1800&h=900&fit=crop"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#624a41]/88" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white">
          <Quote size={48} className="mx-auto mb-8 text-[#c49099]/60" />
          <motion.blockquote
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-display font-medium leading-relaxed mb-10 italic"
          >
            "{testimonials[3].quote}"
          </motion.blockquote>
          <p className="text-white font-semibold text-lg">{testimonials[3].name}</p>
          <p className="text-white/60 text-sm mt-1">{testimonials[3].detail}</p>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-28 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          >
            <motion.p variants={fadeUp} className="text-[#904a51] font-semibold uppercase tracking-widest text-sm mb-4">Let's Talk</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-display font-bold text-[#624a41] mb-6 leading-tight">
              Ready to transform your organization?
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-foreground/70 leading-relaxed mb-10">
              The first conversation is always diagnostic. We'll listen, ask hard questions, and tell you honestly whether we're the right fit — no pitch, no pressure.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <Button className="bg-[#904a51] hover:bg-[#624a41] text-white px-10 py-6 rounded-full text-lg shadow-xl transition-all">
                  Schedule a Consultation <ArrowRight className="ml-2 inline" size={18} />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl overflow-hidden shadow-2xl h-[420px]"
          >
            <img
              src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=700&fit=crop"
              alt="Consultation conversation"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

    </div>
  );
}
