import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Heart,
  MessageCircle,
  RefreshCw,
  Sparkles,
  Star,
} from "lucide-react"
import { useMemo } from "react"
import { useNavigate, useParams } from "react-router-dom"

import { books } from "../data/books"
import { calculateBookScore } from "../utils/recommendationEngine"
import { useOnboarding } from "../context/OnboardingContext"
function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    profile,
    library,
    toggleLiked,
    toggleCompleted,
    setRating,
    setReview,
   } = useOnboarding()

  const book = books.find(
    (item) => item.id === Number(id)
  )

  const liked = book
    ? library.liked.includes(book.id)
    : false

  const completed = book
    ? library.completed.includes(book.id)
    : false

  const rating = book
    ? library.ratings[book.id] || 0
    : 0

  const review = book
    ? library.reviews[book.id] || ""
    : ""

  const matchScore = book
    ? calculateBookScore(profile, book)
    : 0

  const similarBooks = useMemo(() => {
    if (!book) return []

    return books
      .filter((item) => item.id !== book.id)
      .map((item) => ({
        ...item,
        similarity: calculateSimilarity(book, item),
      }))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 3)
  }, [book])

  if (!book) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FAF7F2] px-6">
        <div className="text-center">
          <h1 className="text-4xl font-black text-[#4A2545]">
            Book not found
          </h1>

          <button
            onClick={() => navigate("/recommendations")}
            className="mt-6 rounded-full bg-[#4A2545] px-6 py-3 font-semibold text-white"
          >
            Back to recommendations
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">

      <div className="mx-auto max-w-6xl">

        {/* Back */}

        <button
          onClick={() => navigate("/recommendations")}
          className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
        >
          <ArrowLeft size={17} />
          Back to recommendations
        </button>

        {/* Main book section */}

        <section className="mt-10 grid gap-10 lg:grid-cols-[360px_1fr]">

          {/* Book visual */}

          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="relative flex min-h-[520px] items-end overflow-hidden rounded-[2rem] p-10 shadow-xl"
            style={{
              backgroundColor: book.color,
            }}
          >

            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />

            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-black/5" />

            <div className="relative text-white">

              <p className="text-sm uppercase tracking-[0.25em] text-white/60">
                Lumora selection
              </p>

              <h1 className="mt-5 text-5xl font-black leading-tight">
                {book.title}
              </h1>

              <p className="mt-4 text-lg text-white/70">
                {book.author}
              </p>

            </div>

          </motion.div>

          {/* Details */}

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.15,
            }}
          >

            <div className="flex flex-wrap items-center gap-3">

              <span className="flex items-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2 text-sm font-black text-[#4A2545]">
                <Sparkles size={15} />
                {matchScore}% match
              </span>

              {completed && (
                <span className="flex items-center gap-2 rounded-full bg-[#7D9275] px-4 py-2 text-sm font-bold text-white">
                  <Check size={15} />
                  Completed
                </span>
              )}

            </div>

            <h2 className="mt-6 text-5xl font-black leading-tight text-[#4A2545] md:text-6xl">
              {book.title}
            </h2>

            <p className="mt-3 text-lg text-[#78716C]">
              by {book.author}
            </p>

            <p className="mt-8 max-w-2xl text-base leading-8 text-[#78716C]">
              {book.description}
            </p>

            {/* Tags */}

            <div className="mt-7 flex flex-wrap gap-2">

              {[...book.genre, ...book.interests]
                .slice(0, 6)
                .map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#4A2545] shadow-sm"
                  >
                    {tag}
                  </span>
                ))}

            </div>

            {/* Why recommended */}

            <div className="mt-8 rounded-[1.5rem] bg-[#E8DCE6] p-6">

              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4A2545] text-white">
                  <Sparkles size={17} />
                </div>

                <h3 className="font-bold text-[#4A2545]">
                  Why Lumora recommended this
                </h3>

              </div>

              <p className="mt-4 text-sm leading-7 text-[#4A2545]/70">
                This book aligns with your selected genres,
                interests and reading mood. Its attributes
                closely match the patterns in your Reading DNA.
              </p>

            </div>

            {/* Actions */}

            <div className="mt-8 flex flex-wrap gap-3">

              <button
                onClick={() => toggleLiked(book.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-all ${
                  liked
                    ? "bg-[#D96C4F] text-white"
                    : "bg-white text-[#4A2545] shadow-sm hover:text-[#D96C4F]"
                }`}
              >
                <Heart
                  size={18}
                  fill={liked ? "currentColor" : "none"}
                />
                {liked ? "Liked" : "Like"}
              </button>

              <button
                onClick={() => toggleCompleted(book.id)}
                className={`flex items-center gap-2 rounded-full px-5 py-3 font-semibold transition-all ${
                  completed
                    ? "bg-[#7D9275] text-white"
                    : "bg-white text-[#4A2545] shadow-sm"
                }`}
              >
                <Check size={18} />
                {completed
                  ? "Completed"
                  : "Mark completed"}
              </button>

            </div>

          </motion.div>

        </section>

        {/* Rating + Review */}

        <section className="mt-20 border-t border-[#4A2545]/10 pt-16">

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D96C4F]">
                Your thoughts
              </p>

              <h2 className="mt-3 text-4xl font-black text-[#4A2545]">
                How was the book?
              </h2>

              <div className="mt-7 flex gap-2">

                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(book.id, star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={30}
                      fill={
                        star <= rating
                          ? "#E5B84B"
                          : "transparent"
                      }
                      className={
                        star <= rating
                          ? "text-[#E5B84B]"
                          : "text-[#A8A29E]"
                      }
                    />
                  </button>
                ))}

              </div>

              {rating > 0 && (
                <p className="mt-3 text-sm text-[#78716C]">
                  You rated this book {rating}/5.
                </p>
              )}

            </div>

            <div>

              <div className="flex items-center gap-2 text-[#4A2545]">
                <MessageCircle size={18} />

                <h3 className="font-bold">
                  Write a review
                </h3>
              </div>

              <textarea
                value={review}
                onChange={(event) =>
  setReview(book.id, event.target.value)
}
                placeholder="What did you think about it?"
                rows={5}
                className="mt-4 w-full resize-none rounded-[1.5rem] border border-[#4A2545]/10 bg-white p-5 text-sm text-[#292524] outline-none transition-all placeholder:text-[#A8A29E] focus:border-[#D96C4F] focus:ring-2 focus:ring-[#D96C4F]/10"
              />

              <button
                disabled={!review.trim()}
                className="mt-3 rounded-full bg-[#4A2545] px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                Save review
              </button>

            </div>

          </div>

        </section>

        {/* Similar books */}

        <section className="mt-20 border-t border-[#4A2545]/10 pt-16">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">

            <div>

              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#D96C4F]">
                <RefreshCw size={15} />
                Pattern match
              </div>

              <h2 className="mt-3 text-4xl font-black text-[#4A2545] md:text-5xl">
                Books like this
              </h2>

              <p className="mt-3 max-w-xl text-[#78716C]">
                Based on the attributes of this book,
                Lumora found these similar reads.
              </p>

            </div>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            {similarBooks.map((similarBook, index) => (
              <motion.button
                key={similarBook.id}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -7,
                }}
                onClick={() =>
                  navigate(
                    `/book/${similarBook.id}`
                  )
                }
                className="overflow-hidden rounded-[1.75rem] bg-white text-left shadow-sm transition-shadow hover:shadow-xl"
              >

                <div
                  className="flex h-48 items-end p-6 text-white"
                  style={{
                    backgroundColor:
                      similarBook.color,
                  }}
                >
                  <div>

                    <p className="text-xs uppercase tracking-[0.2em] text-white/60">
                      Similar read
                    </p>

                    <h3 className="mt-2 text-2xl font-black">
                      {similarBook.title}
                    </h3>

                  </div>
                </div>

                <div className="p-5">

                  <p className="text-sm text-[#78716C]">
                    {similarBook.author}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#4A2545]">
                    {similarBook.similarity}% similar
                    <ArrowRight size={15} />
                  </div>

                </div>

              </motion.button>
            ))}

          </div>

        </section>

        </div>
    </main>
  )
}

function calculateSimilarity(bookA, bookB) {
  const genreMatches = bookA.genre.filter(
    (item) => bookB.genre.includes(item)
  ).length

  const interestMatches = bookA.interests.filter(
    (item) => bookB.interests.includes(item)
  ).length

  const moodMatches = bookA.moods.filter(
    (item) => bookB.moods.includes(item)
  ).length

  const genreScore =
    genreMatches /
    Math.max(bookA.genre.length, bookB.genre.length)

  const interestScore =
    interestMatches /
    Math.max(
      bookA.interests.length,
      bookB.interests.length
    )

  const moodScore =
    moodMatches /
    Math.max(bookA.moods.length, bookB.moods.length)

  return Math.round(
    (genreScore * 0.4 +
      interestScore * 0.35 +
      moodScore * 0.25) *
      100
  )
}

export default BookDetails
