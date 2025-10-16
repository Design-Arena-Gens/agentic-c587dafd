'use client'

import { useState } from 'react'
import { Play, Volume2, CheckCircle, Lock, ChevronRight } from 'lucide-react'

export default function Lessons() {
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null)
  const [completedLessons, setCompletedLessons] = useState<Set<number>>(new Set([0, 1]))

  const lessons = [
    {
      id: 0,
      title: 'Introduction to Guaraní',
      level: 'Beginner',
      duration: '15 min',
      topics: ['Alphabet', 'Basic Sounds', 'Greetings'],
      unlocked: true,
      content: {
        intro: 'Welcome to your first Guaraní lesson! Let\'s start with the basics.',
        sections: [
          {
            title: 'Greetings',
            items: [
              { guarani: 'Mba\'éichapa', spanish: 'Hola / ¿Cómo estás?', english: 'Hello / How are you?' },
              { guarani: 'Aguyjé', spanish: 'Gracias', english: 'Thank you' },
              { guarani: 'Ndéve avei', spanish: 'De nada', english: 'You\'re welcome' },
              { guarani: 'Jajoecha peve', spanish: 'Hasta luego', english: 'See you later' }
            ]
          }
        ],
        grammar: 'Guaraní is an agglutinative language with relatively simple phonology. The apostrophe (\') represents a glottal stop.',
        culturalNote: 'Guaraní is one of the few indigenous languages that is spoken by the majority population of a country (Paraguay). It reflects a unique blend of indigenous and European influences.'
      }
    },
    {
      id: 1,
      title: 'Numbers and Counting',
      level: 'Beginner',
      duration: '20 min',
      topics: ['Numbers 1-10', 'Numbers 11-100', 'Counting Objects'],
      unlocked: true,
      content: {
        intro: 'Learn to count in Guaraní and use numbers in everyday situations.',
        sections: [
          {
            title: 'Numbers 1-10',
            items: [
              { guarani: 'Peteĩ', spanish: 'Uno', english: 'One' },
              { guarani: 'Mokõi', spanish: 'Dos', english: 'Two' },
              { guarani: 'Mbohapy', spanish: 'Tres', english: 'Three' },
              { guarani: 'Irundy', spanish: 'Cuatro', english: 'Four' },
              { guarani: 'Po', spanish: 'Cinco', english: 'Five' },
              { guarani: 'Poteĩ', spanish: 'Seis', english: 'Six' },
              { guarani: 'Pokõi', spanish: 'Siete', english: 'Seven' },
              { guarani: 'Pohapy', spanish: 'Ocho', english: 'Eight' },
              { guarani: 'Porundy', spanish: 'Nueve', english: 'Nine' },
              { guarani: 'Pa', spanish: 'Diez', english: 'Ten' }
            ]
          }
        ],
        grammar: 'Guaraní numbers follow a logical pattern. After 10, numbers are formed by combining pa (10) with the single digits.',
        culturalNote: 'Traditional Guaraní counting systems were used for trade and agriculture. Today, numbers are used in both traditional and modern contexts.'
      }
    },
    {
      id: 2,
      title: 'Family and Relationships',
      level: 'Beginner',
      duration: '25 min',
      topics: ['Family Members', 'Possessives', 'Relationships'],
      unlocked: true,
      content: {
        intro: 'Learn vocabulary for talking about family and relationships in Guaraní.',
        sections: [
          {
            title: 'Family Members',
            items: [
              { guarani: 'Sy', spanish: 'Madre', english: 'Mother' },
              { guarani: 'Ru', spanish: 'Padre', english: 'Father' },
              { guarani: 'Tajy', spanish: 'Hijo', english: 'Son' },
              { guarani: 'Tajy kuña', spanish: 'Hija', english: 'Daughter' },
              { guarani: 'Kyvy\'y', spanish: 'Hermano', english: 'Brother' },
              { guarani: 'Reindy', spanish: 'Hermana', english: 'Sister' }
            ]
          }
        ],
        grammar: 'Family terms in Guaraní often include possessive markers that change based on the speaker\'s relationship to the person being discussed.',
        culturalNote: 'Family structure is extremely important in Guaraní culture, with extended families often living together and strong community bonds.'
      }
    },
    {
      id: 3,
      title: 'Food and Dining',
      level: 'Intermediate',
      duration: '30 min',
      topics: ['Food Items', 'Ordering', 'Preferences'],
      unlocked: false
    },
    {
      id: 4,
      title: 'Daily Activities',
      level: 'Intermediate',
      duration: '30 min',
      topics: ['Verbs', 'Time Expressions', 'Routines'],
      unlocked: false
    }
  ]

  const handleCompleteLesson = (id: number) => {
    const newCompleted = new Set(completedLessons)
    newCompleted.add(id)
    setCompletedLessons(newCompleted)
  }

  return (
    <section className="py-20 bg-gray-50 min-h-screen" aria-labelledby="lessons-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 id="lessons-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Interactive Lessons
          </h2>
          <p className="text-xl text-gray-600">
            Follow our structured learning path from beginner to advanced levels.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Lesson List */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h3 className="text-xl font-semibold mb-4">Learning Path</h3>
              <div className="space-y-3">
                {lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => lesson.unlocked && setSelectedLesson(lesson.id)}
                    disabled={!lesson.unlocked}
                    className={`w-full text-left p-4 rounded-lg transition-all ${
                      selectedLesson === lesson.id
                        ? 'bg-primary-500 text-white'
                        : lesson.unlocked
                        ? 'bg-gray-100 hover:bg-primary-50 text-gray-900'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {completedLessons.has(lesson.id) ? (
                            <CheckCircle size={18} className="text-green-500" aria-label="Completed" />
                          ) : lesson.unlocked ? (
                            <Play size={18} aria-label="Available" />
                          ) : (
                            <Lock size={18} aria-label="Locked" />
                          )}
                          <span className="font-semibold">{lesson.title}</span>
                        </div>
                        <div className="text-sm opacity-75">
                          {lesson.level} • {lesson.duration}
                        </div>
                      </div>
                      {selectedLesson === lesson.id && (
                        <ChevronRight size={20} aria-hidden="true" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-2">
            {selectedLesson !== null ? (
              <div className="card p-8 space-y-8">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {lessons[selectedLesson].level}
                    </span>
                    <span className="text-gray-600">{lessons[selectedLesson].duration}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {lessons[selectedLesson].title}
                  </h3>
                  <p className="text-gray-600 text-lg">
                    {lessons[selectedLesson].content?.intro || 'Lesson content coming soon!'}
                  </p>
                </div>

                {lessons[selectedLesson].content && (
                  <>
                    {/* Vocabulary Section */}
                    {lessons[selectedLesson].content.sections.map((section, idx) => (
                      <div key={idx}>
                        <h4 className="text-2xl font-semibold text-gray-900 mb-4">
                          {section.title}
                        </h4>
                        <div className="space-y-3">
                          {section.items.map((item, itemIdx) => (
                            <div
                              key={itemIdx}
                              className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg flex items-center justify-between"
                            >
                              <div className="flex-1">
                                <div className="text-xl font-semibold text-primary-700 mb-1">
                                  {item.guarani}
                                </div>
                                <div className="text-gray-600">{item.english}</div>
                                {item.spanish && (
                                  <div className="text-gray-500 text-sm">{item.spanish}</div>
                                )}
                              </div>
                              <button
                                className="p-3 bg-white hover:bg-primary-100 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
                                aria-label={`Play pronunciation of ${item.guarani}`}
                              >
                                <Volume2 size={24} className="text-primary-600" aria-hidden="true" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}

                    {/* Grammar Explanation */}
                    <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                      <h4 className="text-xl font-semibold text-blue-900 mb-2">
                        Grammar Note
                      </h4>
                      <p className="text-blue-800">
                        {lessons[selectedLesson].content.grammar}
                      </p>
                    </div>

                    {/* Cultural Note */}
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
                      <h4 className="text-xl font-semibold text-amber-900 mb-2">
                        Cultural Insight
                      </h4>
                      <p className="text-amber-800">
                        {lessons[selectedLesson].content.culturalNote}
                      </p>
                    </div>

                    {/* Complete Lesson Button */}
                    {!completedLessons.has(selectedLesson) && (
                      <div className="flex justify-center pt-4">
                        <button
                          onClick={() => handleCompleteLesson(selectedLesson)}
                          className="btn-primary flex items-center space-x-2"
                        >
                          <CheckCircle size={20} aria-hidden="true" />
                          <span>Mark as Complete</span>
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            ) : (
              <div className="card p-12 text-center">
                <BookOpen size={64} className="mx-auto text-gray-400 mb-4" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Select a Lesson to Begin
                </h3>
                <p className="text-gray-600">
                  Choose a lesson from the list to start your Guaraní learning journey.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
