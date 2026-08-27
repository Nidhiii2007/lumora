import { motion } from "motion/react"
import {
  BookOpen,
  Check,
  Heart,
  MessageCircle,
  Star,
} from "lucide-react"
import { useNavigate } from "react-router-dom"

import { books } from "../data/books"
import { useOnboarding } from "../context/OnboardingContext"

function Shelf() {
  const navigate = useNavigate()

  const { library } = useOnboarding()

  const likedBooks = books.filter((book) =>
    library.liked.includes(book.id)
  )

  const completedBooks = books.filter((book) =>
    library.completed.includes(book.id)
  )

  const ratedBooks = books.filter(
    (book) => library.ratings[book.id]
  )

  const reviewedBooks = books.filter(
    (book) =>
      library.reviews[book.id] &&
      library.reviews[book.id].trim()
  )

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
            Your reading space
          </p>

          <h1 className="mt-4 text-5xl font-black tracking-tight text-[#4A2545] md:text-7xl">
            My Shelf
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#78716C]">
            Everything you've liked, completed, rated and reviewed,
            gathered in one place.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="mt-12 grid gap-4 sm:grid-cols-3">

          <ShelfStat
            icon={<Heart size={20} />}
            label="Liked"
            value={likedBooks.length}
          />

          <ShelfStat
            icon={<Check size={20} />}
            label="Completed"
            value={completedBooks.length}
          />

          <ShelfStat
            icon={<Star size={20} />}
            label="Rated"
            value={ratedBooks.length}
          />

        </div>

        {/* Liked */}

        <ShelfSection
          title="Books you love"
          icon={<Heart size={18} />}
          books={likedBooks}
          navigate={navigate}
          emptyText="Books you like will appear here."
        />

        {/* Completed */}

        <ShelfSection
          title="Completed reads"
          icon={<Check size={18} />}
          books={completedBooks}
          navigate={navigate}
          emptyText="Books you finish will appear here."
        />

        {/* Rated */}

        <ShelfSection
          title="Your ratings"
          icon={<Star size={18} />}
          books={ratedBooks}
          navigate={navigate}
          library={library}
          showRating
          emptyText="Books you rate will appear here."
        />

        {/* Reviews */}

        <ReviewSection
          books={reviewedBooks}
          library={library}
          navigate={navigate}
        />

      </div>
    </main>
  )
}

function ShelfStat({
  icon,
  label,
  value,
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-[1.5rem] bg-white p-6 shadow-sm"
    >

      <div className="flex items-center gap-3 text-[#D96C4F]">
        {icon}

        <span className="text-sm font-bold uppercase tracking-wider text-[#78716C]">
          {label}
        </span>
      </div>

      <p className="mt-4 text-4xl font-black text-[#4A2545]">
        {value}
      </p>

    </motion.div>
  )
}

function ShelfSection({
  title,
  icon,
  books,
  navigate,
  library,
  showRating,
  emptyText,
}) {
  return (
    <section className="mt-16">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B5A0]/40 text-[#D96C4F]">
          {icon}
        </div>

        <h2 className="text-3xl font-black text-[#4A2545]">
          {title}
        </h2>

      </div>

      {books.length === 0 ? (
        <div className="mt-6 rounded-[1.5rem] border border-dashed border-[#4A2545]/15 p-10 text-center">

          <BookOpen
            size={30}
            className="mx-auto text-[#A8A29E]"
          />

          <p className="mt-4 text-sm text-[#78716C]">
            {emptyText}
          </p>

        </div>
      ) : (

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {books.map((book, index) => (

            <motion.button
              key={book.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -6,
              }}
              onClick={() =>
                navigate(`/book/${book.id}`)
              }
              className="overflow-hidden rounded-[1.5rem] bg-white text-left shadow-sm transition-shadow hover:shadow-xl"
            >

              <div
                className="flex h-52 items-end p-5 text-white"
                style={{
                  backgroundColor: book.color,
                }}
              >

                <div>

                  <p className="text-xs uppercase tracking-wider text-white/60">
                    Lumora shelf
                  </p>

                  <h3 className="mt-2 text-2xl font-black leading-tight">
                    {book.title}
                  </h3>

                </div>

              </div>

              <div className="p-5">

                <p className="text-sm text-[#78716C]">
                  {book.author}
                </p>

                {showRating && library && (
                  <div className="mt-3 flex items-center gap-1 text-[#E5B84B]">

                    <Star
                      size={15}
                      fill="currentColor"
                    />

                    <span className="text-sm font-bold">
                      {library.ratings[book.id]}/5
                    </span>

                  </div>
                )}

              </div>

            </motion.button>

          ))}

        </div>

      )}

    </section>
  )
}

function ReviewSection({
  books,
  library,
  navigate,
}) {
  return (
    <section className="mt-20 border-t border-[#4A2545]/10 pt-16">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B5A0]/40 text-[#D96C4F]">
          <MessageCircle size={18} />
        </div>

        <h2 className="text-3xl font-black text-[#4A2545]">
          Your reviews
        </h2>

      </div>

      {books.length === 0 ? (

        <div className="mt-6 rounded-[1.5rem] border border-dashed border-[#4A2545]/15 p-10 text-center">

          <MessageCircle
            size={30}
            className="mx-auto text-[#A8A29E]"
          />

          <p className="mt-4 text-sm text-[#78716C]">
            Your book reviews will appear here.
          </p>

        </div>

      ) : (

        <div className="mt-7 grid gap-5 lg:grid-cols-2">

          {books.map((book, index) => {

            const rating = library.ratings[book.id] || 0
            const review = library.reviews[book.id]

            return (
              <motion.button
                key={book.id}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -4,
                }}
                onClick={() =>
                  navigate(`/book/${book.id}`)
                }
                className="rounded-[1.5rem] bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-xl"
              >

                <div className="flex items-start justify-between gap-5">

                  <div>

                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#D96C4F]">
                      Review
                    </p>

                    <h3 className="mt-2 text-xl font-black text-[#4A2545]">
                      {book.title}
                    </h3>

                    <p className="mt-1 text-sm text-[#78716C]">
                      {book.author}
                    </p>

                  </div>

                  {rating > 0 && (
                    <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#FFF4D6] px-3 py-1.5 text-sm font-bold text-[#8A6818]">

                      <Star
                        size={14}
                        fill="currentColor"
                      />

                      {rating}/5

                    </div>
                  )}

                </div>

                <p className="mt-5 text-sm leading-7 text-[#57534E]">
                  "{review}"
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#4A2545]">
                  View book
                  <span>→</span>
                </div>

              </motion.button>
            )
          })}

        </div>

      )}

    </section>
  )
}

export default Shelf