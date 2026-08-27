import { motion } from "motion/react"
import {
  ArrowRight,
  BookOpen,
  Heart,
  Sparkles,
} from "lucide-react"
import { useMemo } from "react"
import { useNavigate } from "react-router-dom"

import { books } from "../data/books"
import { getRecommendations } from "../utils/recommendationEngine"
import { useOnboarding } from "../context/OnboardingContext"

function Recommendations() {
  const navigate = useNavigate()
  const {
  profile,
  library,
  toggleLiked,
} = useOnboarding()

  const recommendations = useMemo(() => {
    return getRecommendations(profile, books)
  }, [profile])

  const topRecommendations = recommendations.slice(0, 6)
return (
  <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
            <Sparkles size={16} />
            Lumora recommendations
          </div>

          <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-[#4A2545] md:text-7xl">
            We found some
            <br />
            books for you.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#78716C] md:text-lg">
            These books are ranked according to your genres,
            interests, moods and preference strengths.
          </p>
        </motion.div>

        {/* Recommendation cards */}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {topRecommendations.map((book, index) => (
           <BookRecommendationCard
  key={book.id}
  book={book}
  index={index}
  onClick={() =>
    navigate(`/book/${book.id}`)
  }
  library={library}
  toggleLiked={toggleLiked}
/>
          ))}

        </div>

        {/* Reading DNA link */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-14 flex justify-center"
        >
          <button
            onClick={() => navigate("/reading-dna")}
            className="flex items-center gap-2 text-sm font-bold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
          >
            View my Reading DNA
            <ArrowRight size={16} />
          </button>
        </motion.div>

      </div>
    </main>
  )
}
function BookRecommendationCard({
  book,
  index,
  onClick,
  library,
  toggleLiked,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -8,
      }}
      onClick={onClick}
      className="group cursor-pointer overflow-hidden rounded-[2rem] border border-[#4A2545]/10 bg-white shadow-sm transition-shadow duration-500 hover:shadow-xl"
    >

      {/* Book visual */}

      <div
        className="relative flex h-72 items-end overflow-hidden p-7"
        style={{
          backgroundColor: book.color,
        }}
      >

        {/* Decorative circles */}

        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-125" />

        <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-black/5" />

        {/* Match badge */}

        <div className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-black text-[#4A2545] shadow-md">
          <Sparkles size={12} />
          {book.matchScore}% match
        </div>

        {/* Book cover text */}

        <div className="relative max-w-[75%] text-white">

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Lumora pick
          </p>

          <h2 className="mt-3 text-3xl font-black leading-tight">
            {book.title}
          </h2>

          <p className="mt-2 text-sm text-white/70">
            {book.author}
          </p>

        </div>

      </div>

      {/* Card body */}

      <div className="p-7">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B5A0]/40 text-[#D96C4F]">
              <BookOpen size={17} />
            </div>

            <span className="text-sm font-semibold text-[#78716C]">
              Recommended for you
            </span>
          </div>

         <button
  onClick={(event) => {
    event.stopPropagation()
    toggleLiked(book.id)
  }}
  className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
    library.liked.includes(book.id)
      ? "border-[#D96C4F] bg-[#D96C4F] text-white"
      : "border-[#4A2545]/10 text-[#4A2545] hover:border-[#D96C4F] hover:text-[#D96C4F]"
  }`}
>
  <Heart
    size={17}
    fill={
      library.liked.includes(book.id)
        ? "currentColor"
        : "none"
    }
  />
</button>

        </div>

        <p className="mt-5 text-sm leading-7 text-[#78716C]">
          {book.description}
        </p>

        {/* Attributes */}

        <div className="mt-5 flex flex-wrap gap-2">

          {book.genre.slice(0, 2).map((genre) => (
            <span
              key={genre}
              className="rounded-full bg-[#E8DCE6] px-3 py-1.5 text-xs font-semibold text-[#4A2545]"
            >
              {genre}
            </span>
          ))}

        </div>

        {/* Explore */}

        <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#4A2545] transition-colors group-hover:text-[#D96C4F]">
          Explore book
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>

      </div>

    </motion.article>
  )
}

export default Recommendations