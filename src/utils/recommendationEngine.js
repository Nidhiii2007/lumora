function calculateMatch(userItems, bookItems) {
  if (!userItems || userItems.length === 0) {
    return 0
  }

  const matches = userItems.filter((item) =>
    bookItems.includes(item)
  )

  return matches.length / userItems.length
}

function calculatePreferenceScore(
  userProfile,
  book
) {
  const relevantItems = [
    ...book.genre,
    ...book.interests,
    ...book.moods,
  ]

  const weights = userProfile.preferenceWeights || {}

  const matchedWeights = relevantItems
    .filter((item) => weights[item])
    .map((item) => weights[item])

  if (matchedWeights.length === 0) {
    return 0
  }

  const totalWeight = matchedWeights.reduce(
    (sum, weight) => sum + weight,
    0
  )

  const maximumWeight = matchedWeights.length * 5

  return totalWeight / maximumWeight
}

export function calculateBookScore(
  userProfile,
  book
) {
  const genreScore = calculateMatch(
    userProfile.genres,
    book.genre
  )

  const interestScore = calculateMatch(
    userProfile.interests,
    book.interests
  )

  const moodScore = calculateMatch(
    userProfile.moods,
    book.moods
  )

  const preferenceScore =
    calculatePreferenceScore(userProfile, book)

  const finalScore =
    genreScore * 0.4 +
    interestScore * 0.3 +
    moodScore * 0.2 +
    preferenceScore * 0.1

  return Math.round(finalScore * 100)
}

export function getRecommendations(
  userProfile,
  books
) {
  return books
    .map((book) => ({
      ...book,
      matchScore: calculateBookScore(
        userProfile,
        book
      ),
    }))
    .sort((a, b) => b.matchScore - a.matchScore)
}