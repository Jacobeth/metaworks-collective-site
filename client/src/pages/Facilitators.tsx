import { motion } from "framer-motion";

const facilitators = [
  {
    name: "Dr. Renée Holloway",
    title: "Senior Facilitator & Organizational Psychologist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=700&fit=crop",
    bio: `Dr. Renée Holloway brings over two decades of experience helping organizations unlock their full potential through the science of human behavior and systems thinking. With a doctorate in Organizational Psychology from Northwestern University and a master's in Industrial Relations, Renée has spent her career at the intersection of people science and business performance.

Before joining metaworks collective, Renée led organizational development initiatives at several Fortune 500 companies, where she designed and implemented culture transformation programs that produced measurable improvements in employee engagement, retention, and productivity. Her work has spanned industries including healthcare, financial services, manufacturing, and technology — giving her a rare cross-sector fluency that clients consistently describe as one of her greatest strengths.

Renée is known for her ability to quickly diagnose the invisible forces that slow organizations down — the unspoken norms, misaligned incentive structures, and communication breakdowns that undermine even the most capable teams. She approaches every engagement with deep curiosity and radical candor, building trust with senior leaders and frontline employees alike.

Her facilitation style blends rigorous research with real-world pragmatism. Renée doesn't rely on off-the-shelf frameworks; she tailors every workshop, retreat, and intervention to the specific context of the organization. Her sessions are challenging, energizing, and — above all — actionable.

Outside of client work, Renée is a sought-after keynote speaker and has been featured in Harvard Business Review, Fast Company, and Forbes. She serves on the advisory boards of two nonprofit organizations focused on leadership development in underserved communities. When she's not in a boardroom or on a stage, you'll find her hiking the Appalachian Trail or mentoring emerging HR professionals through her private coaching practice.

Renée believes that culture isn't a soft concept — it's the operating system of your organization. Fix the OS, and everything else runs better.`,
  },
  {
    name: "Marcus J. Caldwell",
    title: "Executive Coach & Leadership Strategist",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=700&fit=crop",
    bio: `Marcus J. Caldwell is a seasoned executive coach and leadership strategist whose work centers on a deceptively simple question: what makes a leader truly effective — not just in good times, but when the stakes are highest and the pressure is relentless?

With a background in both military leadership and corporate strategy, Marcus brings a distinctive perspective to the work of building high-performance organizations. After serving as an officer in the U.S. Army, he transitioned to the private sector where he held senior leadership roles at two global consulting firms before founding his own executive coaching practice. That practice was eventually acquired and merged into what is now metaworks collective.

Marcus specializes in working with C-suite executives and senior leadership teams navigating significant inflection points — mergers, rapid growth, cultural crises, or leadership transitions. He is particularly skilled at helping leaders develop the self-awareness, emotional intelligence, and strategic clarity needed to lead through ambiguity. His clients describe him as direct, perceptive, and deeply committed to their growth.

He holds an MBA from the Wharton School of Business and certifications in executive coaching from the International Coach Federation. He is also a certified practitioner in several psychometric and 360-degree assessment tools, which he uses to ground his coaching in objective data rather than intuition alone.

Over the course of his career, Marcus has worked with leaders across four continents and coached executives at organizations ranging from early-stage startups to multinational corporations with tens of thousands of employees. He is fluent in the language of both strategy and human dynamics, and he has a gift for helping leaders see the connection between the two.

Beyond his client work, Marcus is the author of a forthcoming book on leadership identity and teaches an executive education course on adaptive leadership at a top-tier business school. He is a husband, father of three, and an avid jazz musician who believes that great leadership, like great improvisation, requires both deep preparation and the courage to let go of the script.`,
  },
  {
    name: "Simone Okafor",
    title: "Change Management Lead & Culture Architect",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&h=700&fit=crop",
    bio: `Simone Okafor is a change management expert and culture architect who has dedicated her career to helping organizations build the internal capacity to adapt, evolve, and thrive — not just once, but continuously. She is a firm believer that lasting organizational change is never imposed from the outside; it is cultivated from within.

Simone's path to consulting was unconventional. She began her career as a social worker, developing a deep understanding of human systems, community dynamics, and the often invisible barriers that prevent people and institutions from reaching their potential. That foundation informs everything she does. When she shifted into the corporate world, first in internal HR leadership roles and later as an independent consultant, she brought with her a level of human-centered insight that immediately set her apart.

Over the past fifteen years, Simone has led complex change initiatives at organizations undergoing digital transformation, post-merger integration, workforce restructuring, and diversity, equity, and inclusion overhauls. She has a particular expertise in helping organizations move from stated values to lived values — closing the gap between what leadership says the culture is and what employees actually experience day to day.

Her facilitation style is warm, inclusive, and highly participatory. Simone creates conditions where people at every level of an organization feel safe enough to tell the truth — and courageous enough to act on it. She is known for designing large-scale workshops and change journeys that generate genuine momentum rather than cynicism.

Simone holds a master's degree in Organizational Change Management from Pepperdine University and a bachelor's in Sociology from Howard University. She is a certified Change Management Professional (CMP) and holds additional credentials in facilitation design and conflict resolution.

When she's not working with clients, Simone volunteers with a nonprofit that trains young women of color in leadership and entrepreneurship, and she contributes regularly to publications focused on the future of work. She lives in Atlanta with her family and a well-loved garden that she tends to with the same intentionality she brings to her work.`,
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
        <div className="flex flex-col gap-24">
          {facilitators.map((person, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 lg:gap-16 items-start`}
              >
                {/* Image */}
                <div className="w-full lg:w-[340px] flex-shrink-0">
                  <div className="rounded-3xl overflow-hidden shadow-xl aspect-[4/5]">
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
