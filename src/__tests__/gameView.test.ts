import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia, type Pinia } from 'pinia'
import { nextTick } from 'vue'
import GameView from '@/views/GameView.vue'
import { getQuizByPlanetId } from '@/data/quizzes'
import { useGameStore } from '@/stores/gameStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import { useSettingsStore } from '@/stores/settingsStore'

vi.mock('vue-router', () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }))

const questions = getQuizByPlanetId('mars', 'en')!.questions
const speak = vi.fn()
const cancel = vi.fn()
let pinia: Pinia

/** Finds the shown question, because questions and answers are shuffled. */
async function answer(wrapper: ReturnType<typeof mountGame>, correct: boolean) {
  const shown = wrapper.find('.question-text').text()
  const question = questions.find((q) => q.question === shown)!
  const rightText = question.answers[question.correctIndex]
  const button = wrapper
    .findAll('.answer-btn')
    .find((b) => (b.find('.answer-text').text() === rightText) === correct)!
  await button.trigger('click')
  return question
}

function mountGame(gameType: string) {
  return mount(GameView, {
    props: { planetId: 'mars', gameType },
    global: { plugins: [pinia] },
    attachTo: document.body,
  })
}

beforeEach(() => {
  vi.useFakeTimers()
  speak.mockClear()
  cancel.mockClear()
  vi.stubGlobal('speechSynthesis', { speak, cancel, getVoices: () => [] })
  vi.stubGlobal(
    'SpeechSynthesisUtterance',
    class {
      constructor(public text: string) {}
    },
  )
  const node = () => ({
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    frequency: { setValueAtTime: vi.fn() },
    gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
  })
  vi.stubGlobal(
    'AudioContext',
    class {
      currentTime = 0
      createOscillator = node
      createGain = node
    },
  )
  pinia = createPinia()
  setActivePinia(pinia)
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('quiz', () => {
  it('runs through every question and can be played again', async () => {
    const wrapper = mountGame('quiz-challenge')
    for (const i of questions.keys()) {
      expect(wrapper.find('.progress-text').text()).toBe(`Question ${i + 1} of ${questions.length}`)
      const question = await answer(wrapper, true)
      expect(wrapper.find('.explanation').text()).toBe(question.explanation)
      await wrapper.find('.result-feedback button').trigger('click')
    }
    await nextTick()
    expect(wrapper.find('.final-score').text()).toBe('100')
    expect(useProgressStore().getGameProgress('mars', 'quiz-challenge')?.timesPlayed).toBe(1)

    await wrapper.find('.result-actions button').trigger('click')
    expect(wrapper.find('.progress-text').text()).toContain('Question 1')
  })

  it('moves focus to the next button after an answer', async () => {
    const wrapper = mountGame('quiz-challenge')
    await answer(wrapper, true)
    await nextTick()
    expect(document.activeElement).toBe(wrapper.find('.result-feedback button').element)
  })

  it('can be played again after scoring zero', async () => {
    const wrapper = mountGame('quiz-challenge')
    for (let i = 0; i < questions.length; i++) {
      await answer(wrapper, false)
      await wrapper.find('.result-feedback button').trigger('click')
    }
    await nextTick()
    await wrapper.find('.result-actions button').trigger('click')
    expect(wrapper.find('.progress-text').text()).toContain('Question 1')
  })

  it('reads the next question without cutting it off or revealing its answer', async () => {
    const wrapper = mountGame('quiz-challenge')
    await answer(wrapper, true)
    await wrapper.find('.result-feedback button').trigger('click')
    vi.advanceTimersByTime(2000)
    expect(speak).toHaveBeenCalledTimes(1)
    expect(speak.mock.calls[0][0].text).toBe(wrapper.find('.question-text').text())
    expect(Math.max(...cancel.mock.invocationCallOrder)).toBeLessThan(
      speak.mock.invocationCallOrder[0],
    )
    expect(useSettingsStore().locale).toBe('en')
  })
})

describe('asteroid ace badge', () => {
  it.each([
    [3, true],
    [0, false],
  ])('with %i lives left at the end: %s', async (lives, earned) => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe() {}
        disconnect() {}
      },
    )
    mountGame('asteroid-dodge')
    const game = useGameStore()
    game.lives = lives
    game.updateTime(60)
    await nextTick()
    expect(usePlayerStore().hasBadge('asteroid-ace')).toBe(earned)
  })
})
