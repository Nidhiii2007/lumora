import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  Code,
  Compass,
  Heart,
  History,
  Lightbulb,
  Rocket,
  Sparkles,
  Telescope,
  Users,
} from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOnboarding } from "../context/OnboardingContext"

const interests = [
  {
    name: "Psychology",
    icon: Brain,
  },
  {
    name: "Technology",
    icon: Code,
  },
  {
    name: "Artificial Intelligence",
    icon: Sparkles,
  },
  {
    name: "Science",
    icon: Telescope,
  },
  {
    name: "Space",
    icon: Rocket,
  },
  {
    name: "History",
    icon: History,
  },
  {
    name: "Business",
    icon: BriefcaseBusiness,
  },
  {
    name: "Personal Growth",
    icon: Lightbulb,
  },
  {
    name: "Relationships",
    icon: Heart,
  },
  {
    name: "Travel",
    icon: Compass,
  },
  {
    name: "Human Behavior",
    icon: Users,
  },
]

function Interests() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useOnboarding()

  const [selectedInterests, setSelectedInterests] = useState(
    profile.interests
  )

  const toggleInterest = (interest) => {
    setSelectedInterests((current) =>
      current.includes(interest)
        ? current.filter((item) => item !== interest)
        : [...current, interest]
    )
  }

  const continueToNextStep = () => {
    updateProfile("interests", selectedInterests)
    navigate("/discover/mood")
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Top bar */}

        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/discover")}
            className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <span className="text-sm font-medium text-[#78716C]">
            02 / 04
          </span>
        </div>

        {/* Progress */}

        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#4A2545]/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "50%" }}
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
            Your interests
          </p>

          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#4A2545] md:text-7xl">
            What makes you
            <br />
            curious?
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#78716C] md:text-lg">
            Tell us about the ideas, subjects and worlds
            you naturally want to explore.
          </p>
        </motion.div>

        {/* Interest cards */}

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {interests.map((interest, index) => {
            const Icon = interest.icon
            const selected = selectedInterests.includes(
              interest.name
            )

            return (
              <motion.button
                key={interest.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleInterest(interest.name)}
                className={`group relative min-h-32 overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
                  selected
                    ? "border-[#4A2545] bg-[#4A2545] text-white shadow-lg"
                    : "border-[#4A2545]/10 bg-white text-[#4A2545] hover:border-[#D96C4F]/50 hover:shadow-md"
                }`}
              >
                <Icon
                  size={23}
                  className={
                    selected
                      ? "text-[#E5B84B]"
                      : "text-[#D96C4F]"
                  }
                />

                <span className="mt-6 block text-sm font-bold md:text-base">
                  {interest.name}
                </span>

                {selected && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#E5B84B]"
                  />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Bottom actions */}

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-[#78716C]">
            {selectedInterests.length === 0
              ? "Choose the things you're curious about"
              : `${selectedInterests.length} ${
                  selectedInterests.length === 1
                    ? "interest"
                    : "interests"
                } selected`}
          </p>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            disabled={selectedInterests.length === 0}
            onClick={continueToNextStep}
            className={`flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition-all ${
              selectedInterests.length > 0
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

export default Interests