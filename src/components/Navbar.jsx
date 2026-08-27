import {
  Search,
  Menu,
  X,
  BookHeart,
} from "lucide-react"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigate = useNavigate()

  const goTo = (path) => {
    setMobileMenuOpen(false)
    navigate(path)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#4A2545]/10 bg-[#FAF7F2]/90 backdrop-blur-md">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

        {/* Logo */}

        <button
          onClick={() => goTo("/")}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4A2545] text-lg text-white">
            L
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#4A2545]">
            Lumora
          </span>
        </button>

        {/* Desktop Navigation */}

        <div className="hidden items-center gap-8 md:flex">

          <button
            onClick={() => goTo("/discover")}
            className="text-sm font-medium text-[#292524] transition-colors hover:text-[#D96C4F]"
          >
            Discover
          </button>

          <button
            onClick={() => goTo("/#how-it-works")}
            className="text-sm font-medium text-[#292524] transition-colors hover:text-[#D96C4F]"
          >
            How it works
          </button>

          <button
            onClick={() => goTo("/#features")}
            className="text-sm font-medium text-[#292524] transition-colors hover:text-[#D96C4F]"
          >
            Features
          </button>

        </div>

        {/* Desktop Actions */}

        <div className="hidden items-center gap-3 md:flex">

          <button
            onClick={() => goTo("/shelf")}
            className="flex items-center gap-2 rounded-full border border-[#4A2545]/10 bg-white px-4 py-2.5 text-sm font-bold text-[#4A2545] transition-all hover:border-[#D96C4F] hover:text-[#D96C4F]"
          >
            <BookHeart size={17} />
            My Shelf
          </button>

         <button
  onClick={() => {
    goTo("/search")
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }}
  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A2545]/15 text-[#4A2545] transition-all hover:border-[#D96C4F] hover:text-[#D96C4F]"
  aria-label="Search"
>
  <Search size={18} />
</button>
          <button
            onClick={() => goTo("/discover")}
            className="rounded-full bg-[#4A2545] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5D3157] hover:shadow-lg"
          >
            Start discovering
          </button>

        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#4A2545]/15 text-[#4A2545] md:hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>

      </nav>

      {/* Mobile Navigation */}

      {mobileMenuOpen && (
        <div className="border-t border-[#4A2545]/10 bg-[#FAF7F2] px-6 py-6 md:hidden">

          <div className="flex flex-col gap-5">

            <button
              onClick={() => goTo("/")}
              className="text-left font-medium text-[#292524]"
            >
              Home
            </button>

            <button
              onClick={() => goTo("/discover")}
              className="text-left font-medium text-[#292524]"
            >
              Discover
            </button>

            <button
              onClick={() => goTo("/shelf")}
              className="flex items-center gap-2 text-left font-medium text-[#292524]"
            >
              <BookHeart size={17} />
              My Shelf
            </button>

            <button
              onClick={() => goTo("/#how-it-works")}
              className="text-left font-medium text-[#292524]"
            >
              How it works
            </button>

            <button
              onClick={() => goTo("/#features")}
              className="text-left font-medium text-[#292524]"
            >
              Features
            </button>

            <button
              onClick={() => goTo("/discover")}
              className="rounded-full bg-[#4A2545] px-6 py-3 font-semibold text-white"
            >
              Start discovering
            </button>

          </div>

        </div>
      )}

    </header>
  )
}

export default Navbar