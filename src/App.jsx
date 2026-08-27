import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import HowItWorks from "./components/HowItWorks"
import Discover from "./pages/Discover"
import Interests from "./pages/Interests"
import { OnboardingProvider } from "./context/OnboardingContext"
import Mood from "./pages/Mood"
import Preferences from "./pages/Preferences"
import ReadingDNA from "./pages/ReadingDNA"
import Recommendations from "./pages/Recommendations"
import BookDetails from "./pages/BookDetails"
import Shelf from "./pages/Shelf"
import Search from "./pages/Search"

function Home() {
  return (
    <div className="min-h-screen bg-[#FAF7F2]">
      <main>
        <Hero />
        <HowItWorks />
      </main>
    </div>
  )
}



function App() {
  return (
   <OnboardingProvider>
  <BrowserRouter>

    <Navbar />

    <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/discover"
            element={<Discover />}
          />

          <Route
            path="/discover/interests"
            element={<Interests />}
          />
          <Route
  path="/discover/mood"
  element={<Mood />}
/>
<Route
  path="/discover/preferences"
  element={<Preferences />}
/>
<Route
  path="/reading-dna"
  element={<ReadingDNA />}
/>
<Route
  path="/recommendations"
  element={<Recommendations />}
/>
<Route
  path="/book/:id"
  element={<BookDetails />}
/>
<Route
  path="/shelf"
  element={<Shelf />}
/>
<Route
  path="/search"
  element={<Search />}
/>
        </Routes>
      </BrowserRouter>
    </OnboardingProvider>
  )
}

export default App