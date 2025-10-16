'use client'

import { useState } from 'react'
import { Volume2, RotateCcw, ArrowLeft, ArrowRight, Check, X } from 'lucide-react'

export default function Vocabulary() {
  const [mode, setMode] = useState<'flashcards' | 'quiz'>('flashcards')
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [score, setScore] = useState({ correct: 0, total: 0 })
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)

  const vocabularyCards = [
    { guarani: 'Yvága', english: 'Sky', spanish: 'Cielo', category: 'Nature' },
    { guarani: 'Ka\'aguy', english: 'Forest', spanish: 'Bosque', category: 'Nature' },
    { guarani: 'Ysyry', english: 'River', spanish: 'Río', category: 'Nature' },
    { guarani: 'Kuarahy', english: 'Sun', spanish: 'Sol', category: 'Nature' },
    { guarani: 'Jasy', english: 'Moon', spanish: 'Luna', category: 'Nature' },
    { guarani: 'Yvytu', english: 'Wind', spanish: 'Viento', category: 'Nature' },
    { guarani: 'Óga', english: 'House', spanish: 'Casa', category: 'Places' },
    { guarani: 'Tembiaporã', english: 'Good work', spanish: 'Buen trabajo', category: 'Phrases' },
  ]

  const quizQuestions = [
    {
      question: 'What does "Kuarahy" mean?',
      options: ['Moon', 'Sun', 'Star', 'Cloud'],
      correct: 1
    },
    {
      question: 'How do you say "Forest" in Guaraní?',
      options: ['Yvága', 'Ka\'aguy', 'Ysyry', 'Óga'],
      correct: 1
    },
    {
      question: 'What is "Jasy"?',
      options: ['Wind', 'River', 'Moon', 'Sky'],
      correct: 2
    }
  ]

  const handleNextCard = () => {
    setIsFlipped(false)
    setCurrentCard((prev) => (prev + 1) % vocabularyCards.length)
  }

  const handlePrevCard = () => {
    setIsFlipped(false)
    setCurrentCard((prev) => (prev - 1 + vocabularyCards.length) % vocabularyCards.length)
  }

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
    const isCorrect = answerIndex === quizQuestions[currentCard % quizQuestions.length].correct
    setScore({
      correct: score.correct + (isCorrect ? 1 : 0),
      total: score.total + 1
    })

    setTimeout(() => {
      setSelectedAnswer(null)
      handleNextCard()
    }, 1500)
  }

  return (
    <section className="py-20 bg-gray-50 min-h-screen" aria-labelledby="vocabulary-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 id="vocabulary-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Vocabulary Builder
          </h2>
          <p className="text-xl text-gray-600">
            Master Guaraní vocabulary with interactive flashcards and quizzes.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg bg-white shadow-md p-1" role="tablist">
            <button
              onClick={() => setMode('flashcards')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'flashcards'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              role="tab"
              aria-selected={mode === 'flashcards'}
            >
              Flashcards
            </button>
            <button
              onClick={() => setMode('quiz')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                mode === 'quiz'
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              role="tab"
              aria-selected={mode === 'quiz'}
            >
              Quiz
            </button>
          </div>
        </div>

        {mode === 'flashcards' ? (
          <div className="space-y-8">
            {/* Flashcard */}
            <div className="flex justify-center">
              <div className="w-full max-w-2xl">
                <div
                  className="card relative h-96 cursor-pointer perspective-1000"
                  onClick={() => setIsFlipped(!isFlipped)}
                  role="button"
                  tabIndex={0}
                  aria-label="Flip flashcard"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setIsFlipped(!isFlipped)
                    }
                  }}
                >
                  <div
                    className={`absolute inset-0 p-8 flex flex-col items-center justify-center transition-all duration-500 ${
                      isFlipped ? 'opacity-0' : 'opacity-100'
                    }`}
                  >
                    <span className="text-sm font-medium text-primary-600 mb-4">
                      {vocabularyCards[currentCard].category}
                    </span>
                    <h3 className="text-5xl font-bold text-gray-900 mb-6">
                      {vocabularyCards[currentCard].guarani}
                    </h3>
                    <button
                      className="p-4 bg-primary-100 hover:bg-primary-200 rounded-full transition-colors"
                      aria-label="Play pronunciation"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Volume2 size={32} className="text-primary-600" aria-hidden="true" />
                    </button>
                    <div className="absolute bottom-8 text-gray-400 text-sm">
                      Click to reveal translation
                    </div>
                  </div>

                  <div
                    className={`absolute inset-0 p-8 flex flex-col items-center justify-center transition-all duration-500 bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-xl ${
                      isFlipped ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="text-sm font-medium mb-4 opacity-90">
                      Translation
                    </span>
                    <h3 className="text-4xl font-bold mb-2">
                      {vocabularyCards[currentCard].english}
                    </h3>
                    <p className="text-2xl opacity-90">
                      {vocabularyCards[currentCard].spanish}
                    </p>
                    <div className="absolute bottom-8 text-white/70 text-sm">
                      Click to see Guaraní
                    </div>
                  </div>
                </div>

                {/* Card Navigation */}
                <div className="flex items-center justify-between mt-6">
                  <button
                    onClick={handlePrevCard}
                    className="btn-outline flex items-center space-x-2"
                    aria-label="Previous card"
                  >
                    <ArrowLeft size={20} aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center space-x-4">
                    <span className="text-gray-600 font-medium">
                      {currentCard + 1} / {vocabularyCards.length}
                    </span>
                    <button
                      onClick={() => setIsFlipped(false)}
                      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      aria-label="Reset card"
                    >
                      <RotateCcw size={20} className="text-gray-600" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    onClick={handleNextCard}
                    className="btn-primary flex items-center space-x-2"
                    aria-label="Next card"
                  >
                    <span>Next</span>
                    <ArrowRight size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex justify-center">
              <div className="flex flex-wrap gap-3">
                {['All', 'Nature', 'Places', 'Phrases'].map((category) => (
                  <button
                    key={category}
                    className="px-4 py-2 rounded-full bg-white hover:bg-primary-50 text-gray-700 border border-gray-200 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            {/* Quiz Score */}
            <div className="card p-6 mb-8 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Your Score</h3>
                <p className="text-3xl font-bold text-primary-600">
                  {score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0}%
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-600">
                  {score.correct} correct out of {score.total}
                </p>
                <button
                  onClick={() => setScore({ correct: 0, total: 0 })}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium mt-1"
                >
                  Reset Score
                </button>
              </div>
            </div>

            {/* Quiz Question */}
            <div className="card p-8">
              <div className="mb-8">
                <span className="text-sm font-medium text-primary-600 mb-2 block">
                  Question {(currentCard % quizQuestions.length) + 1} of {quizQuestions.length}
                </span>
                <h3 className="text-2xl font-bold text-gray-900">
                  {quizQuestions[currentCard % quizQuestions.length].question}
                </h3>
              </div>

              <div className="space-y-4">
                {quizQuestions[currentCard % quizQuestions.length].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => selectedAnswer === null && handleQuizAnswer(idx)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 rounded-lg text-left font-medium transition-all flex items-center justify-between ${
                      selectedAnswer === null
                        ? 'bg-gray-100 hover:bg-primary-50 text-gray-900'
                        : selectedAnswer === idx
                        ? idx === quizQuestions[currentCard % quizQuestions.length].correct
                          ? 'bg-green-100 text-green-800 border-2 border-green-500'
                          : 'bg-red-100 text-red-800 border-2 border-red-500'
                        : idx === quizQuestions[currentCard % quizQuestions.length].correct
                        ? 'bg-green-100 text-green-800 border-2 border-green-500'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <span>{option}</span>
                    {selectedAnswer !== null && (
                      <>
                        {idx === quizQuestions[currentCard % quizQuestions.length].correct && (
                          <Check size={24} className="text-green-600" aria-label="Correct answer" />
                        )}
                        {selectedAnswer === idx && idx !== quizQuestions[currentCard % quizQuestions.length].correct && (
                          <X size={24} className="text-red-600" aria-label="Incorrect answer" />
                        )}
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
