import { motion } from "motion/react"
import {
  ArrowRight,
  Brain,
  Compass,
  Sparkles,
} from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOnboarding } from "../context/OnboardingContext"

function ReadingDNA() {
  const navigate = useNavigate()
 const {
  profile,
  resetProfile,
} = useOnboarding()

  const [stage, setStage] = useState("analyzing")

  useEffect(() => {
    const timer = setTimeout(() => {
      setStage("revealed")
    }, 3500)

    return () => clearTimeout(timer)
  }, [])

  const dna = useMemo(() => {
    const items = Object.entries(profile.preferenceWeights)

    return items
      .map(([name, weight]) => ({
        name,
        score: weight * 20,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
  }, [profile.preferenceWeights])

  const personality = useMemo(() => {
    const top = dna[0]?.name

    if (
      ["Psychology", "Human Behavior", "Philosophy"].includes(top)
    ) {
      return {
        title: "The Curious Thinker",
        description:
          "You're drawn to ideas, human behavior and stories that make you stop and think.",
        icon: Brain,
      }
    }

    if (
      ["Fantasy", "Adventure", "Science Fiction"].includes(top)
    ) {
      return {
        title: "The Curious Explorer",
        description:
          "You love stepping into new worlds, discovering possibilities and going beyond the ordinary.",
        icon: Compass,
      }
    }

    return {
      title: "The Curious Reader",
      description:
        "Your reading taste blends curiosity, discovery and a desire to find something meaningful.",
      icon: Sparkles,
    }
  }, [dna])

  const PersonalityIcon = personality.icon

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-12 lg:px-10">

      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-6xl items-center justify-center">

        {stage === "analyzing" ? (
          <AnalysisScreen />
        ) : (
         <RevealScreen
  dna={dna}
  personality={personality}
  PersonalityIcon={PersonalityIcon}
  onContinue={() => navigate("/recommendations")}
  onStartFresh={() => {
    resetProfile()
    navigate("/discover")
  }}
/>
        )}

      </div>
    </main>
  )
}

function AnalysisScreen() {
  const messages = [
    "Mapping your interests...",
    "Finding your reading patterns...",
    "Measuring your preferences...",
    "Building your Reading DNA...",
  ]

  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((current) =>
        current < messages.length - 1
          ? current + 1
          : current
      )
    }, 800)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-2xl text-center"
    >
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 5, -5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#4A2545] text-white shadow-xl"
      >
        <Sparkles size={38} />
      </motion.div>

      <p className="mt-10 text-sm font-bold uppercase tracking-[0.3em] text-[#D96C4F]">
        Lumora is thinking
      </p>

      <h1 className="mt-4 text-5xl font-black tracking-tight text-[#4A2545] md:text-7xl">
        Understanding
        <br />
        your taste.
      </h1>

      <motion.p
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-7 text-lg text-[#78716C]"
      >
        {messages[messageIndex]}
      </motion.p>

      <div className="mx-auto mt-10 h-2 max-w-md overflow-hidden rounded-full bg-[#4A2545]/10">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 3.4, ease: "easeInOut" }}
          className="h-full rounded-full bg-[#D96C4F]"
        />
      </div>
    </motion.div>
  )
}

function RevealScreen({
  dna,
  personality,
  PersonalityIcon,
  onContinue,
  onStartFresh,
}) {
  return (
    <div className="w-full">

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#D96C4F]">
          Your Reading DNA
        </p>

        <h1 className="mt-4 text-5xl font-black tracking-tight text-[#4A2545] md:text-7xl">
          We've got a feeling
          <br />
          about your taste.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#78716C] md:text-lg">
          Lumora mapped your preferences into a personal
          reading profile. Here's what stands out.
        </p>
      </motion.div>

      {/* DNA scores */}

      <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {dna.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{
              opacity: 0,
              y: 30,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
              delay: 0.2 + index * 0.1,
            }}
            className="rounded-[1.75rem] border border-[#4A2545]/10 bg-white p-6 shadow-sm"
          >
            <div className="flex items-center justify-between">

              <h3 className="font-bold text-[#4A2545]">
                {item.name}
              </h3>

              <span className="font-black text-[#D96C4F]">
                {item.score}%
              </span>

            </div>

            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#4A2545]/10">

              <motion.div
                initial={{ width: 0 }}
                animate={{
                  width: `${item.score}%`,
                }}
                transition={{
                  duration: 1,
                  delay: 0.5 + index * 0.1,
                }}
                className="h-full rounded-full bg-[#4A2545]"
              />

            </div>
          </motion.div>
        ))}

      </div>

      {/* Personality */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.8,
        }}
        className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] bg-[#4A2545] p-8 text-white shadow-xl md:p-10"
      >

        <div className="flex flex-col gap-6 md:flex-row md:items-center">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#E5B84B] text-[#4A2545]">
            <PersonalityIcon size={28} />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F2B5A0]">
              Your reader type
            </p>

            <h2 className="mt-2 text-3xl font-black">
              {personality.title}
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-white/70">
              {personality.description}
            </p>
          </div>

        </div>

      </motion.div>

      {/* Continue */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 1.2,
        }}
        className="mt-10 flex justify-center"
      >

        <motion.button
          whileHover={{
            y: -3,
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          onClick={onContinue}
          className="flex items-center gap-3 rounded-full bg-[#D96C4F] px-8 py-4 font-bold text-white shadow-lg transition-shadow hover:shadow-xl"
        >
          Show me my recommendations
          <ArrowRight size={19} />
        </motion.button>
<motion.button
  whileHover={{
    y: -2,
  }}
  whileTap={{
    scale: 0.97,
  }}
  onClick={onStartFresh}
  className="mt-4 flex items-center gap-2 rounded-full border border-[#4A2545]/15 bg-white px-6 py-3 text-sm font-bold text-[#4A2545] transition-all hover:border-[#D96C4F] hover:text-[#D96C4F]"
>
  Start fresh
</motion.button>
      </motion.div>

    </div>
  )
}

export default ReadingDNA