<script setup lang="ts">
import { ref, computed, nextTick, onUnmounted } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { useSettingsStore } from '@/stores/settingsStore'
import { useAudio } from '@/composables/useAudio'
import { useI18n } from '@/i18n'
import { getQuizByPlanetId } from '@/data/quizzes'
import { shuffle, shuffleAnswers } from '@/utils/shuffle'
import GameButton from '@/components/ui/GameButton.vue'

const gameStore = useGameStore()
const settingsStore = useSettingsStore()
const audio = useAudio()
const { t } = useI18n()

const quizSet = computed(() => getQuizByPlanetId(gameStore.currentPlanetId ?? '', settingsStore.locale))
const questions = computed(() => shuffle(quizSet.value?.questions ?? []).map(shuffleAnswers))

const currentIndex = ref(0)
const selectedAnswer = ref<number | null>(null)
const showResult = ref(false)
const correctCount = ref(0)
const answerTimer = ref(0)
let timerInterval: ReturnType<typeof setInterval> | null = null

const currentQuestion = computed(() => questions.value[currentIndex.value])
const isCorrect = computed(() => selectedAnswer.value === currentQuestion.value?.correctIndex)
const isLastQuestion = computed(() => currentIndex.value >= questions.value.length - 1)
const isQuizDone = computed(() => currentIndex.value >= questions.value.length)

function startTimer() {
  answerTimer.value = 0
  timerInterval = setInterval(() => {
    answerTimer.value++
  }, 1000)
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

// Keyboard and screen reader users continue where the action is
const nextButton = ref<InstanceType<typeof GameButton> | null>(null)
const questionHeading = ref<HTMLElement | null>(null)

function selectAnswer(index: number) {
  if (showResult.value) return
  selectedAnswer.value = index
  showResult.value = true
  // Focusing also scrolls the button into view on small screens
  nextTick(() => nextButton.value?.$el.focus())
  stopTimer()
  audio.stopSpeaking()

  if (index === currentQuestion.value?.correctIndex) {
    correctCount.value++
    const speedBonus = Math.max(0, 10 - answerTimer.value) * 2
    gameStore.addScore(20 + speedBonus)
    audio.playSuccess()
    audio.speakLater(currentQuestion.value?.explanation ?? '', 500)
  } else {
    audio.playFail()
    audio.speakLater(t('notQuite') + ' ' + (currentQuestion.value?.explanation ?? ''), 400)
  }
}

function nextQuestion() {
  showResult.value = false
  selectedAnswer.value = null
  audio.stopSpeaking()
  currentIndex.value++

  if (isQuizDone.value) {
    const percentage = Math.round((correctCount.value / questions.value.length) * 100)
    gameStore.score = percentage
    gameStore.endGame()
  } else {
    startTimer()
    readCurrentQuestion()
    nextTick(() => questionHeading.value?.focus())
  }
}

function readCurrentQuestion() {
  const q = currentQuestion.value
  if (q) {
    audio.speak(q.question)
  }
}

// Read the first question aloud on start
startTimer()
// Wait a moment so voices are loaded
audio.speakLater(currentQuestion.value?.question ?? '', 600)

// Speak button handler
function speakQuestion() {
  readCurrentQuestion()
}

onUnmounted(() => {
  audio.stopSpeaking()
  stopTimer()
})
</script>

<template>
  <div class="quiz-challenge" v-if="!isQuizDone">
    <div class="quiz-progress">
      <span class="progress-text">
        {{ t('questionOf', { current: currentIndex + 1, total: questions.length }) }}
      </span>
      <div class="progress-dots">
        <span
          v-for="(_, i) in questions"
          :key="i"
          class="dot"
          :class="{
            'dot--current': i === currentIndex,
            'dot--done': i < currentIndex,
          }"
        />
      </div>
    </div>

    <div class="question-card" v-if="currentQuestion">
      <div class="question-header">
        <h2 ref="questionHeading" class="question-text" tabindex="-1">{{ currentQuestion.question }}</h2>
        <button class="speak-btn" @click="speakQuestion" aria-label="Read question aloud" title="Read aloud">
          &#128264;
        </button>
      </div>

      <div class="answers">
        <button
          v-for="(answer, i) in currentQuestion.answers"
          :key="i"
          class="answer-btn"
          :class="{
            'answer-btn--correct': showResult && i === currentQuestion.correctIndex,
            'answer-btn--wrong': showResult && i === selectedAnswer && !isCorrect,
            'answer-btn--disabled': showResult,
          }"
          @click="selectAnswer(i)"
          :disabled="showResult"
        >
          <span class="answer-letter">{{ ['A', 'B', 'C', 'D'][i] }}</span>
          <span class="answer-text">{{ answer }}</span>
        </button>
      </div>

      <Transition name="slide-up">
        <div v-if="showResult" class="result-feedback">
          <div class="feedback-header" :class="isCorrect ? 'feedback--correct' : 'feedback--wrong'">
            <span class="feedback-icon">{{ isCorrect ? '&#10004;' : '&#10060;' }}</span>
            <span>{{ isCorrect ? t('correct') : t('notQuite') }}</span>
          </div>
          <p class="explanation">{{ currentQuestion.explanation }}</p>
          <GameButton ref="nextButton" @click="nextQuestion">
            {{ isLastQuestion ? t('seeResults') : t('nextQuestion') }}
          </GameButton>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
.question-text:focus {
  outline: none;
}

.quiz-challenge {
  height: 100%;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  padding: var(--space-lg) var(--game-padding);
  max-width: 500px;
  margin: 0 auto;
  gap: var(--space-lg);
}

.quiz-progress {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
}

.progress-text {
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.progress-dots {
  display: flex;
  gap: 6px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  transition: all var(--transition-normal);
}

.dot--current {
  background: var(--color-primary);
  box-shadow: 0 0 8px rgba(0, 212, 255, 0.5);
  transform: scale(1.3);
}

.dot--done {
  background: var(--color-success);
}

.question-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.question-header {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  justify-content: center;
}

.question-text {
  font-size: var(--font-size-xl);
  text-align: center;
  line-height: 1.4;
}

.speak-btn {
  width: 44px;
  height: 44px;
  min-width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.1);
  font-size: 1.3rem;
  transition: background var(--transition-fast);
  flex-shrink: 0;
}

.speak-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.answers {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.answer-btn {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  border-radius: var(--border-radius-md);
  background: var(--color-bg-card);
  border: 2px solid rgba(255, 255, 255, 0.1);
  text-align: left;
  min-height: var(--button-min-height);
  transition: all var(--transition-fast);
}

.answer-btn:hover:not(.answer-btn--disabled) {
  background: var(--color-bg-card-hover);
  border-color: rgba(255, 255, 255, 0.2);
}

.answer-btn:active:not(.answer-btn--disabled) {
  transform: scale(0.98);
}

.answer-btn--correct {
  background: color-mix(in srgb, var(--color-success) 15%, transparent) !important;
  border-color: var(--color-success) !important;
}

.answer-btn--wrong {
  background: color-mix(in srgb, var(--color-danger) 15%, transparent) !important;
  border-color: var(--color-danger) !important;
  animation: shake 0.4s ease;
}

.answer-btn--disabled {
  cursor: default;
}

.answer-letter {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.1);
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.answer-text {
  font-size: var(--font-size-base);
}

.result-feedback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  border-radius: var(--border-radius-md);
  background: var(--color-bg-card);
}

.feedback-header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.feedback--correct {
  color: var(--color-success);
}

.feedback--wrong {
  color: var(--color-danger);
}

.explanation {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  line-height: 1.5;
}

.slide-up-enter-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}
</style>
