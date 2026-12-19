import { describe, expect, it } from 'vitest'
import { calculateStars } from '@/data/gameConfig'
import { galaxyPlaces, FACTS_PER_PLACE, HOME_PLACE_ID } from '@/data/galaxy'
import { planets } from '@/data/planets'
import { quizzes, getQuizByPlanetId } from '@/data/quizzes'
import { shuffleAnswers } from '@/utils/shuffle'
import en from '@/i18n/en'

describe('quiz', () => {
  it('keeps the right answer when answers are shuffled', () => {
    for (const question of quizzes.flatMap((q) => q.questions)) {
      const shuffled = shuffleAnswers(question)
      expect(shuffled.answers[shuffled.correctIndex]).toBe(question.answers[question.correctIndex])
      expect([...shuffled.answers].sort()).toEqual([...question.answers].sort())
    }
  })

  it('moves the right answer to every position', () => {
    const question = quizzes[0].questions[0]
    const positions = new Set(Array.from({ length: 300 }, () => shuffleAnswers(question).correctIndex))
    expect(positions.size).toBe(question.answers.length)
  })

  it('has matching English and German questions', () => {
    for (const planet of planets) {
      const english = getQuizByPlanetId(planet.id, 'en')!.questions
      const german = getQuizByPlanetId(planet.id, 'de')!.questions
      expect(german.map((q) => q.correctIndex)).toEqual(english.map((q) => q.correctIndex))
    }
  })
})

it('gives three Asteroid Dodge stars only for a long flight', () => {
  // 100 points per second, at most about 6000
  expect([1200, 2500, 5000].map((s) => calculateStars(s, 'asteroid-dodge'))).toEqual([1, 2, 3])
})

it('has texts for every planet stat and galaxy place', () => {
  const keys = [
    ...planets.flatMap((p) =>
      ['distanceFromSun', 'diameter', 'dayLength', 'yearLength'].map((k) => `planet.${p.id}.${k}`),
    ),
    ...galaxyPlaces.map((p) => `galaxy.${p.id}`),
    ...galaxyPlaces
      .filter((p) => p.id !== HOME_PLACE_ID)
      .flatMap((p) => [
        `galaxy.${p.id}.distance`,
        ...Array.from({ length: FACTS_PER_PLACE }, (_, i) => `galaxy.${p.id}.fact${i + 1}`),
      ]),
  ]
  expect(keys.filter((key) => !(key in en))).toEqual([])
})
