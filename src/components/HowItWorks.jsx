import { motion } from "motion/react"
import { Heart, Sparkles, BookOpen } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Tell us what you love",
    description:
      "Choose the genres, topics and moods that make you want to keep turning the page.",
    icon: Heart,
    color: "#D96C4F",
    bg: "#F2B5A0",
  },
  {
    number: "02",
    title: "We understand your taste",
    description:
      "Lumora compares your preferences with the characteristics of thousands of books.",
    icon: Sparkles,
    color: "#4A2545",
    bg: "#E8DCE6",
  },
  {
    number: "03",
    title: "Discover your next read",
    description:
      "The strongest matches rise to the top, giving you recommendations that feel personal.",
    icon: BookOpen,
    color: "#7D9275",
    bg: "#E3E9DE",
  },
]

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
            How Lumora works
          </p>

          <h2 className="mt-4 text-4xl font-black leading-tight tracking-tight text-[#4A2545] md:text-6xl">
            Finding the right book
            <br />
            should feel effortless.
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#78716C] md:text-lg">
            Lumora turns your interests into a personalized reading profile,
            then uses intelligent content matching to discover books that
            align with your taste.
          </p>
        </motion.div>

        {/* Steps */}

        <div className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20">

          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <motion.article
                key={step.number}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[2rem] border border-[#4A2545]/10 bg-[#FAF7F2] p-8 transition-shadow duration-500 hover:shadow-xl md:p-10"
              >

                {/* Decorative circle */}

                <div
                  className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-60 transition-transform duration-700 group-hover:scale-125"
                  style={{ backgroundColor: step.bg }}
                />

                {/* Number */}

                <div className="relative flex items-center justify-between">

                  <span className="text-sm font-bold tracking-[0.2em] text-[#78716C]">
                    {step.number}
                  </span>

                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-sm"
                    style={{ backgroundColor: step.color }}
                  >
                    <Icon size={20} />
                  </div>

                </div>

                {/* Content */}

                <div className="relative mt-14">

                  <h3 className="text-2xl font-bold leading-tight text-[#4A2545]">
                    {step.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#78716C] md:text-base">
                    {step.description}
                  </p>

                </div>

                {/* Bottom accent */}

                <div className="relative mt-10 h-1.5 overflow-hidden rounded-full bg-[#4A2545]/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: 0.4 + index * 0.15,
                    }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: step.color }}
                  />
                </div>

              </motion.article>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default HowItWorks