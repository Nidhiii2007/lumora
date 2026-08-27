import { motion } from "motion/react"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useOnboarding } from "../context/OnboardingContext"

const genres = [
  "Fiction",
  "Fantasy",
  "Science Fiction",
  "Mystery",
  "Thriller",
  "Romance",
  "Horror",
  "Historical Fiction",
  "Biography",
  "Psychology",
  "Self-Help",
  "Philosophy",
  "Science",
  "Technology",
  "Business",
  "Adventure",
]

function Discover() {
  const navigate = useNavigate()
 const {
  profile,
  updateProfile,
  resetProfile,
} = useOnboarding()

  const [selectedGenres, setSelectedGenres] = useState(
    profile.genres
  )

  const toggleGenre = (genre) => {
    setSelectedGenres((current) =>
      current.includes(genre)
        ? current.filter((item) => item !== genre)
        : [...current, genre]
    )
  }
  const startFresh = () => {
  const confirmed = window.confirm(
    "Start fresh? Your current taste profile will be reset."
  )

  if (confirmed) {
    resetProfile()
    setSelectedGenres([])
  }
}

  const continueToNextStep = () => {
    updateProfile("genres", selectedGenres)
    navigate("/discover/interests")
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">
      <div className="mx-auto max-w-5xl">

        {/* Top navigation */}

        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <span className="text-sm font-medium text-[#78716C]">
            01 / 04
          </span>
        </div>

        {/* Progress */}

        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#4A2545]/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "25%" }}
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
            Discover your taste
          </p>

          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#4A2545] md:text-7xl">
            What kind of books
            <br />
            pull you in?
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#78716C] md:text-lg">
            Start with the genres you naturally reach for.
            Choose as many as you like.
          </p>
                </motion.div>

        {/* Start fresh */}

        <div className="mt-6 flex justify-end">
          <button
            onClick={startFresh}
            className="rounded-full border border-[#4A2545]/10 bg-white px-5 py-3 text-sm font-bold text-[#4A2545] transition-all hover:border-[#D96C4F] hover:text-[#D96C4F]"
          >
            Start fresh
          </button>
        </div>

        {/* Genre selection */}

        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {genres.map((genre, index) => {
            const selected = selectedGenres.includes(genre)

            return (
              <motion.button
                key={genre}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleGenre(genre)}
               className={`group relative min-h-24 overflow-hidden rounded-2xl border p-5 text-left text-white transition-all duration-300 ${
  selected
    ? "border-[#4A2545] bg-[#4A2545] shadow-xl"
    : index % 5 === 0
      ? "border-[#4A2545] bg-[#4A2545] hover:-translate-y-1 hover:shadow-xl"
      : index % 5 === 1
        ? "border-[#D96C4F] bg-[#D96C4F] hover:-translate-y-1 hover:shadow-xl"
        : index % 5 === 2
          ? "border-[#E5B84B] bg-[#E5B84B] text-[#4A2545] hover:-translate-y-1 hover:shadow-xl"
          : index % 5 === 3
            ? "border-[#7D9275] bg-[#7D9275] hover:-translate-y-1 hover:shadow-xl"
            : "border-[#D98F7A] bg-[#D98F7A] hover:-translate-y-1 hover:shadow-xl"
}`}
              >
                <span
  className={`text-sm font-bold md:text-base ${
    !selected && index % 5 === 2
      ? "text-[#4A2545]"
      : "text-white"
  }`}
>
                  {genre}
                </span>

                {selected && (
                  <motion.span
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="absolute bottom-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-[#E5B84B] text-[#4A2545]"
                  >
                    <Check size={14} strokeWidth={3} />
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Bottom actions */}

        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-[#78716C]">
            {selectedGenres.length === 0
              ? "Choose at least one genre"
              : `${selectedGenres.length} ${
                  selectedGenres.length === 1
                    ? "genre"
                    : "genres"
                } selected`}
          </p>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            disabled={selectedGenres.length === 0}
            onClick={continueToNextStep}
            className={`flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition-all ${
              selectedGenres.length > 0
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

export default Discover