import { motion } from "framer-motion";

const facilitators = [
  {
    name: "Dr. Renée Holloway",
    title: "Senior Facilitator & Organizational Psychologist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop",
    bio: `Dr. Renée Holloway brings over two decades of experience helping organizations unlock their potential through the science of human behavior and systems thinking. With a doctorate in Organizational Psychology from Northwestern University, she has led culture transformation programs across Fortune 500 companies spanning healthcare, finance, and technology. Renée is known for her ability to quickly diagnose the invisible forces that slow organizations down — unspoken norms, misaligned incentives, and communication breakdowns that undermine even the most capable teams. She tailors every workshop and intervention to the specific context of her clients, blending rigorous research with real-world pragmatism to produce sessions that are challenging, energizing, and above all, actionable.`,
  },
  {
    name: "Marcus J. Caldwell",
    title: "Executive Coach & Leadership Strategist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop",
    bio: `Marcus J. Caldwell is a seasoned executive coach with a background in both military leadership and corporate strategy. After serving as a U.S. Army officer, he built a coaching practice focused on C-suite executives navigating mergers, rapid growth, and leadership transitions. Holding an MBA from the Wharton School and ICF coaching credentials, Marcus has worked with leaders across four continents and coached executives at organizations ranging from early-stage startups to multinational corporations. He is particularly skilled at helping leaders develop the self-awareness and strategic clarity needed to lead through ambiguity. His clients consistently describe him as direct, perceptive, and deeply committed to their long-term growth.`,
  },
  {
    name: "Simone Okafor",
    title: "Change Management Lead & Culture Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=700&fit=crop",
    bio: `Simone Okafor is a change management expert who began her career as a social worker, giving her a uniquely human-centered perspective on organizational dynamics. Over fifteen years, she has led complex transformation initiatives spanning digital overhauls, post-merger integration, workforce restructuring, and DEI reform. Simone has a particular expertise in closing the gap between stated values and lived culture — helping organizations move from what leadership says they stand for to what employees actually experience day to day. A certified Change Management Professional, she is known for creating spaces where people at every level feel safe enough to tell the truth, and courageous enough to act on it.`,
  },
];

export default function Facilitators() {
  return (
    <div className="min-h-screen pt-32 pb-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-5 text-[#624a41]">
            Our Facilitators
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Meet the experienced practitioners who guide our clients through meaningful, lasting transformation.
          </p>
        </motion.div>

        {/* Bios */}
        <div className="flex flex-col divide-y divide-border">
          {facilitators.map((person, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-16 items-stretch py-16`}
              >
                {/* Image */}
                <div className="w-full lg:w-[280px] flex-shrink-0">
                  <div className="rounded-3xl overflow-hidden shadow-xl h-full min-h-[260px]">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div className="flex-1">
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-[#624a41] mb-2">
                    {person.name}
                  </h2>
                  <p className="text-[#904a51] font-semibold text-lg mb-6">
                    {person.title}
                  </p>
                  <div className="space-y-4">
                    {person.bio.trim().split("\n\n").map((para, i) => (
                      <p key={i} className="text-foreground/75 leading-relaxed text-base">
                        {para.trim()}
                      </p>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
