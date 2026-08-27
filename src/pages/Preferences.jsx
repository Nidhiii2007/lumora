import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Sparkles,
} from "lucide-react"
import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOnboarding } from "../context/OnboardingContext"

const ratingLabels = {
  1: "Not really",
  2: "A little",
  3: "I like it",
  4: "Really like it",
  5: "Love it",
}

function Preferences() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useOnboarding()

  const preferenceItems = useMemo(() => {
    return [...profile.genres, ...profile.interests]
  }, [profile.genres, profile.interests])

  const [weights, setWeights] = useState(() => {
    const initial = {}

    preferenceItems.forEach((item) => {
      initial[item] = profile.preferenceWeights[item] || 3
    })

    return initial
  })

  const updateWeight = (item, value) => {
    setWeights((current) => ({
      ...current,
      [item]: value,
    }))
  }

  const buildReadingDNA = () => {
    updateProfile("preferenceWeights", weights)
    navigate("/reading-dna")
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Top navigation */}

        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/discover/mood")}
            className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <span className="text-sm font-medium text-[#78716C]">
            04 / 04
          </span>
        </div>

        {/* Progress */}

        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#4A2545]/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.9 }}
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
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B5A0] text-[#4A2545]">
              <Heart size={20} />
            </div>

            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
              One last thing
            </p>
          </div>

          <h1 className="mt-5 text-5xl font-black leading-tight tracking-tight text-[#4A2545] md:text-7xl">
            How much do you
            <br />
            love these?
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#78716C] md:text-lg">
            Your answers help Lumora understand what matters
            most to you. There are no wrong answers.
          </p>
        </motion.div>

        {/* Preference list */}

        <div className="mt-12 space-y-4">
          {preferenceItems.map((item, index) => {
            const value = weights[item] || 3

            return (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="rounded-[1.75rem] border border-[#4A2545]/10 bg-white p-6 shadow-sm md:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#4A2545]">
                      {item}
                    </h3>

                    <p className="mt-1 text-sm text-[#78716C]">
                      {ratingLabels[value]}
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5B84B]/30 text-[#4A2545]">
                    <Sparkles size={18} />
                  </div>
                </div>

                {/* Rating buttons */}

                <div className="mt-6 flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => {
                    const active = rating <= value

                    return (
                      <motion.button
                        key={rating}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => updateWeight(item, rating)}
                        className={`h-10 flex-1 rounded-full text-sm font-bold transition-all duration-300 ${
                          active
                            ? "bg-[#4A2545] text-white shadow-md"
                            : "bg-[#FAF7F2] text-[#78716C] hover:bg-[#F2B5A0]/40"
                        }`}
                      >
                        {rating}
                      </motion.button>
                    )
                  })}
                </div>

                {/* Visual rating bar */}

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#4A2545]/10">
                  <motion.div
                    animate={{
                      width: `${value * 20}%`,
                    }}
                    transition={{
                      duration: 0.4,
                    }}
                    className="h-full rounded-full bg-[#D96C4F]"
                  />
                </div>

                <div className="mt-2 flex justify-between text-xs text-[#A8A29E]">
                  <span>Not really</span>
                  <span>Love it</span>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Continue */}

        <div className="mt-10 flex justify-end">
          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={buildReadingDNA}
            className="flex items-center gap-3 rounded-full bg-[#4A2545] px-7 py-4 font-semibold text-white shadow-lg transition-all hover:bg-[#5D3157] hover:shadow-xl"
          >
            Build my Reading DNA
            <ArrowRight size={19} />
          </motion.button>
        </div>

      </div>
    </main>
  )
}

export default Preferences