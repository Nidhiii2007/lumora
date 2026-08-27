import { createContext, useContext, useEffect, useState } from "react"

const OnboardingContext = createContext(null)

const defaultProfile = {
  genres: [],
  interests: [],
  moods: [],
  preferenceWeights: {},
}

const defaultLibrary = {
  liked: [],
  completed: [],
  ratings: {},
  reviews: {},
}

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key)

    return saved ? JSON.parse(saved) : fallback
  } catch {
    return fallback
  }
}

export function OnboardingProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    loadFromStorage("lumora-profile", defaultProfile)
  )

  const [library, setLibrary] = useState(() =>
    loadFromStorage("lumora-library", defaultLibrary)
  )

  useEffect(() => {
    localStorage.setItem(
      "lumora-profile",
      JSON.stringify(profile)
    )
  }, [profile])

  useEffect(() => {
    localStorage.setItem(
      "lumora-library",
      JSON.stringify(library)
    )
  }, [library])

  const updateProfile = (field, value) => {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }))
  }


  const resetProfile = () => {
  setProfile(defaultProfile)
}

  const toggleLiked = (bookId) => {
    setLibrary((current) => ({
      ...current,
      liked: current.liked.includes(bookId)
        ? current.liked.filter((id) => id !== bookId)
        : [...current.liked, bookId],
    }))
  }

  const toggleCompleted = (bookId) => {
    setLibrary((current) => ({
      ...current,
      completed: current.completed.includes(bookId)
        ? current.completed.filter((id) => id !== bookId)
        : [...current.completed, bookId],
    }))
  }

  const setRating = (bookId, rating) => {
    setLibrary((current) => ({
      ...current,
      ratings: {
        ...current.ratings,
        [bookId]: rating,
      },
    }))
  }

  const setReview = (bookId, review) => {
    setLibrary((current) => ({
      ...current,
      reviews: {
        ...current.reviews,
        [bookId]: review,
      },
    }))
  }

  return (
    <OnboardingContext.Provider
      value={{
        profile,
        updateProfile,
        resetProfile,

        library,
        toggleLiked,
        toggleCompleted,
        setRating,
        setReview,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  )
}

export function useOnboarding() {
  const context = useContext(OnboardingContext)

  if (!context) {
    throw new Error(
      "useOnboarding must be used inside OnboardingProvider"
    )
  }

  return context
}