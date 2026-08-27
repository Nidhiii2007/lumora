import { motion } from "motion/react"
import { useNavigate } from "react-router-dom"
import { ArrowRight, Sparkles } from "lucide-react"

const books = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    color: "#4A2545",
    textColor: "#FFFFFF",
    rotate: -8,
    position: "left",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    color: "#D96C4F",
    textColor: "#FFFFFF",
    rotate: 7,
    position: "right",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    color: "#E5B84B",
    textColor: "#4A2545",
    rotate: -3,
    position: "center",
  },
]

function Hero() {
    const navigate = useNavigate()
  return (
    <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden px-6 py-20 lg:px-10">

      {/* Decorative background shapes */}

      <motion.div
        animate={{
          y: [0, -18, 0],
          rotate: [0, 4, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[8%] top-[18%] h-24 w-24 rounded-full bg-[#F2B5A0]/50 blur-sm"
      />

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[10%] top-[22%] h-32 w-32 rounded-full bg-[#7D9275]/30"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-9rem)] max-w-7xl flex-col items-center justify-center">

        {/* Small introduction */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-[#4A2545]/10 bg-white/70 px-4 py-2 text-sm font-medium text-[#4A2545] shadow-sm backdrop-blur"
        >
          <Sparkles size={15} className="text-[#D96C4F]" />

          Personalized reading, reimagined.
        </motion.div>

        {/* Main heading */}

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.1,
            ease: "easeOut",
          }}
          className="max-w-5xl text-center text-6xl font-black leading-[0.95] tracking-[-0.04em] text-[#4A2545] sm:text-7xl md:text-8xl lg:text-[9rem]"
        >
          Your next
          <br />

         <span className="inline-block">
  great read
</span>

          <br />

          is waiting.
        </motion.h1>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.5,
          }}
          className="mt-8 max-w-2xl text-center text-base leading-7 text-[#78716C] sm:text-lg md:text-xl"
        >
          Tell Lumora what you love to read.
          We'll uncover books that match your interests,
          your mood, and your curiosity.
        </motion.p>

        {/* CTA */}

        <motion.button
        onClick={() => navigate("/discover")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.7,
          }}
          whileHover={{
            y: -4,
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="group mt-9 flex items-center gap-3 rounded-full bg-[#4A2545] px-7 py-4 font-semibold text-white shadow-lg shadow-[#4A2545]/15"
        >
          Discover your taste

          <ArrowRight
            size={19}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>

        {/* Floating books */}

        <div className="relative mt-16 hidden h-56 w-full max-w-4xl md:block">

          {/* Left book */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
              rotate: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: -8,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.8 },
              x: { duration: 0.8, delay: 0.8 },
              rotate: { duration: 0.8, delay: 0.8 },
              y: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            whileHover={{
              scale: 1.06,
              rotate: -4,
              y: -8,
            }}
            className="absolute left-[8%] top-4 h-48 w-32 cursor-pointer rounded-lg bg-[#4A2545] p-5 text-white shadow-2xl"
          >
            <div className="flex h-full flex-col justify-between">
              <div className="text-xs uppercase tracking-[0.2em] opacity-60">
                Fiction
              </div>

              <div>
                <h3 className="text-xl font-bold leading-tight">
                  The Midnight Library
                </h3>

                <p className="mt-2 text-xs opacity-70">
                  Matt Haig
                </p>
              </div>
            </div>
          </motion.div>

          {/* Center book */}

          <motion.div
            initial={{
              opacity: 0,
              y: 60,
              rotate: 8,
            }}
            animate={{
              opacity: 1,
              y: [0, -14, 0],
              rotate: -3,
            }}
            transition={{
              opacity: { duration: 0.8, delay: 1 },
              rotate: { duration: 0.8, delay: 1 },
              y: {
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            whileHover={{
              scale: 1.08,
              rotate: 0,
              y: -10,
            }}
            className="absolute left-1/2 top-0 h-56 w-36 -translate-x-1/2 cursor-pointer rounded-lg bg-[#E5B84B] p-5 text-[#4A2545] shadow-2xl"
          >
            <div className="flex h-full flex-col justify-between">

              <div className="text-xs uppercase tracking-[0.2em] opacity-60">
                Classics
              </div>

              <div>
                <h3 className="text-2xl font-bold leading-tight">
                  The Alchemist
                </h3>

                <p className="mt-2 text-xs opacity-70">
                  Paulo Coelho
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right book */}

          <motion.div
            initial={{
              opacity: 0,
              x: 80,
              rotate: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
              rotate: 7,
              y: [0, -9, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.9 },
              x: { duration: 0.8, delay: 0.9 },
              rotate: { duration: 0.8, delay: 0.9 },
              y: {
                duration: 4.8,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            whileHover={{
              scale: 1.06,
              rotate: 4,
              y: -8,
            }}
            className="absolute right-[8%] top-5 h-48 w-32 cursor-pointer rounded-lg bg-[#D96C4F] p-5 text-white shadow-2xl"
          >
            <div className="flex h-full flex-col justify-between">

              <div className="text-xs uppercase tracking-[0.2em] opacity-60">
                Growth
              </div>

              <div>
                <h3 className="text-xl font-bold leading-tight">
                  Atomic Habits
                </h3>

                <p className="mt-2 text-xs opacity-70">
                  James Clear
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  )
}

export default Hero