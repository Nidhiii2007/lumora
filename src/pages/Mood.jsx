import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Flame,
  Heart,
  Lightbulb,
  Moon,
  Rocket,
  Smile,
  Sparkles,
} from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOnboarding } from "../context/OnboardingContext"

const moods = [
  {
    name: "Calm & Reflective",
    icon: Moon,
    color: "#7D9275",
    background: "#E3E9DE",
  },
  {
    name: "Intense & Thrilling",
    icon: Flame,
    color: "#D96C4F",
    background: "#F2B5A0",
  },
  {
    name: "Thought-provoking",
    icon: Brain,
    color: "#4A2545",
    background: "#E8DCE6",
  },
  {
    name: "Emotional",
    icon: Heart,
    color: "#C65F68",
    background: "#F3D6D8",
  },
  {
    name: "Adventurous",
    icon: Rocket,
    color: "#D49A2A",
    background: "#F5E7B9",
  },
  {
    name: "Inspirational",
    icon: Sparkles,
    color: "#A56A3A",
    background: "#F0D8C4",
  },
  {
    name: "Light & Fun",
    icon: Smile,
    color: "#7D9275",
    background: "#E3E9DE",
  },
  {
    name: "Deep & Meaningful",
    icon: Lightbulb,
    color: "#4A2545",
    background: "#E8DCE6",
  },
]

function Mood() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useOnboarding()

  const [selectedMoods, setSelectedMoods] = useState(profile.moods)

  const toggleMood = (mood) => {
    setSelectedMoods((current) =>
      current.includes(mood)
        ? current.filter((item) => item !== mood)
        : [...current, mood]
    )
  }

  const continueToNextStep = () => {
    updateProfile("moods", selectedMoods)
    navigate("/discover/preferences")
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Top navigation */}

        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/discover/interests")}
            className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <span className="text-sm font-medium text-[#78716C]">
            03 / 04
          </span>
        </div>

        {/* Progress */}

        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#4A2545]/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "75%" }}
            transition={{ duration: 0.8 }}
            className="h-full rounded-full bg-[#D96C4F]"
          />
        </div>

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-16 max-w-3xl"
        >
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
            Your reading mood
          </p>

          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#4A2545] md:text-7xl">
            What are you in
            <br />
            the mood for?
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#78716C] md:text-lg">
            Books can make you think, laugh, cry, wonder or
            escape. Tell us what you're looking for right now.
          </p>
        </motion.div>

        {/* Mood cards */}

        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {moods.map((mood, index) => {
            const Icon = mood.icon
            const selected = selectedMoods.includes(mood.name)

            return (
              <motion.button
                key={mood.name}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                whileHover={{
                  y: -6,
                  rotate: index % 2 === 0 ? -1 : 1,
                }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleMood(mood.name)}
                className={`relative min-h-44 overflow-hidden rounded-[1.75rem] border p-6 text-left transition-all duration-300 ${
                  selected
                    ? "border-[#4A2545] shadow-xl"
                    : "border-transparent shadow-sm hover:shadow-lg"
                }`}
                style={{
                  backgroundColor: selected
                    ? mood.color
                    : mood.background,
                  color: selected ? "#FFFFFF" : "#4A2545",
                }}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${
                    selected
                      ? "bg-white/15"
                      : "bg-white/70"
                  }`}
                >
                  <Icon
                    size={22}
                    style={{
                      color: selected ? "#FFFFFF" : mood.color,
                    }}
                  />
                </div>

                <div className="mt-8">
                  <h3 className="text-base font-bold">
                    {mood.name}
                  </h3>
                </div>

                {selected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-5 top-5 h-3 w-3 rounded-full bg-[#E5B84B]"
                  />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Bottom actions */}

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-[#78716C]">
            {selectedMoods.length === 0
              ? "Choose one or more moods"
              : `${selectedMoods.length} ${
                  selectedMoods.length === 1
                    ? "mood"
                    : "moods"
                } selected`}
          </p>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            disabled={selectedMoods.length === 0}
            onClick={continueToNextStep}
            className={`flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition-all ${
              selectedMoods.length > 0
                ? "bg-[#4A2545] text-white shadow-lg hover:bg-[#5D3157]"
                : "cursor-not-allowed bg-[#4A2545]/10 text-[#78716C]"
            }`}
          >
            Continue
            <ArrowRight size={18} />
          </motion.button>
        </div>

      </div>
    </main>
  )
}

export default Mood