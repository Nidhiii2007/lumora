import { motion } from "motion/react"
import {
  ArrowLeft,
  ArrowRight,
  Search as SearchIcon,
  Sparkles,
} from "lucide-react"
import { useEffect, useMemo, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

import { books } from "../data/books"

function Search() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const searchInputRef = useRef(null)

useEffect(() => {
  searchInputRef.current?.focus()
}, [])

  const results = useMemo(() => {
    const search = query.trim().toLowerCase()

    if (!search) {
      return books
    }

    return books.filter((book) => {
      const titleMatch = book.title
        .toLowerCase()
        .includes(search)

      const authorMatch = book.author
        .toLowerCase()
        .includes(search)

      const genreMatch = book.genre.some((genre) =>
        genre.toLowerCase().includes(search)
      )

      const interestMatch = book.interests.some(
        (interest) =>
          interest.toLowerCase().includes(search)
      )

      return (
        titleMatch ||
        authorMatch ||
        genreMatch ||
        interestMatch
      )
    })
  }, [query])

  return (
    <main className="min-h-screen bg-[#FAF7F2] px-6 py-10 lg:px-10">

      <div className="mx-auto max-w-7xl">

        {/* Back */}

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm font-semibold text-[#4A2545] transition-colors hover:text-[#D96C4F]"
        >
          <ArrowLeft size={17} />
          Back to home
        </button>

        {/* Header */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mt-12"
        >
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-[#D96C4F]">
            <Sparkles size={16} />
            Explore Lumora
          </div>

          <h1 className="mt-4 text-5xl font-black tracking-tight text-[#4A2545] md:text-7xl">
            Find your next read.
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-8 text-[#78716C]">
            Search by book title, author, genre or interest.
          </p>
        </motion.div>

        {/* Search box */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
          }}
          className="mt-10 max-w-3xl"
        >
          <div className="flex items-center gap-3 rounded-[1.5rem] border border-[#4A2545]/10 bg-white px-5 py-4 shadow-sm focus-within:border-[#D96C4F] focus-within:ring-2 focus-within:ring-[#D96C4F]/10">

            <SearchIcon
              size={21}
              className="shrink-0 text-[#D96C4F]"
            />

            <input
             ref={searchInputRef}
              type="text"
              value={query}
              onChange={(event) =>
                setQuery(event.target.value)
              }
              placeholder="Search books, authors, genres..."
              className="w-full bg-transparent text-base text-[#292524] outline-none placeholder:text-[#A8A29E]"
            />

          </div>
        </motion.div>

        {/* Results heading */}

        <div className="mt-12 flex items-center justify-between">

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#D96C4F]">
              {query
                ? "Search results"
                : "All books"}
            </p>

            <h2 className="mt-2 text-3xl font-black text-[#4A2545]">
              {results.length}{" "}
              {results.length === 1
                ? "book"
                : "books"}{" "}
              found
            </h2>
          </div>

        </div>

        {/* Results */}

        {results.length > 0 ? (

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {results.map((book, index) => (

              <motion.button
                key={book.id}
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * 0.06,
                }}
                whileHover={{
                  y: -7,
                }}
                onClick={() =>
                  navigate(`/book/${book.id}`)
                }
                className="group overflow-hidden rounded-[2rem] bg-white text-left shadow-sm transition-shadow hover:shadow-xl"
              >

                {/* Book visual */}

                <div
                  className="relative flex h-56 items-end overflow-hidden p-7 text-white"
                  style={{
                    backgroundColor: book.color,
                  }}
                >

                  <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-125" />

                  <div className="relative">

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                      Lumora book
                    </p>

                    <h3 className="mt-3 text-3xl font-black leading-tight">
                      {book.title}
                    </h3>

                  </div>

                </div>

                {/* Book information */}

                <div className="p-6">

                  <p className="text-sm text-[#78716C]">
                    {book.author}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {book.genre.slice(0, 2).map(
                      (genre) => (
                        <span
                          key={genre}
                          className="rounded-full bg-[#E8DCE6] px-3 py-1.5 text-xs font-semibold text-[#4A2545]"
                        >
                          {genre}
                        </span>
                      )
                    )}

                  </div>

                  <div className="mt-5 flex items-center gap-2 text-sm font-bold text-[#4A2545] group-hover:text-[#D96C4F]">
                    View book
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </div>

                </div>

              </motion.button>

            ))}

          </div>

        ) : (

          <div className="mt-8 rounded-[2rem] border border-dashed border-[#4A2545]/15 p-12 text-center">

            <SearchIcon
              size={35}
              className="mx-auto text-[#A8A29E]"
            />

            <h3 className="mt-4 text-2xl font-black text-[#4A2545]">
              No books found
            </h3>

            <p className="mt-2 text-[#78716C]">
              Try another title, author or genre.
            </p>

          </div>

        )}

      </div>
    </main>
  )
}

export default Search