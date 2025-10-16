'use client'

import { BookOpen, Volume2, Users, Trophy, Brain, Globe } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Lessons',
      description: 'Engaging lessons with multimedia elements including audio, visual aids, and real-world examples.',
      color: 'bg-primary-100 text-primary-600'
    },
    {
      icon: Volume2,
      title: 'Audio Pronunciation',
      description: 'Native speaker recordings for every word and phrase to perfect your pronunciation.',
      color: 'bg-secondary-100 text-secondary-700'
    },
    {
      icon: Brain,
      title: 'Vocabulary Tools',
      description: 'Flashcards, quizzes, and spaced repetition to build your vocabulary effectively.',
      color: 'bg-primary-100 text-primary-600'
    },
    {
      icon: Trophy,
      title: 'Gamified Learning',
      description: 'Earn points, unlock badges, and compete on leaderboards to stay motivated.',
      color: 'bg-secondary-100 text-secondary-700'
    },
    {
      icon: Globe,
      title: 'Cultural Insights',
      description: 'Learn about Guaraní culture, traditions, and history alongside the language.',
      color: 'bg-primary-100 text-primary-600'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with fellow learners, practice together, and get your questions answered.',
      color: 'bg-secondary-100 text-secondary-700'
    }
  ]

  return (
    <section className="py-20 bg-white" aria-labelledby="features-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="features-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Learn Guaraní
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform combines modern learning techniques with cultural immersion to help you master Guaraní.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="card p-8 hover:scale-105 transition-transform duration-200"
              >
                <div className={`inline-flex p-4 rounded-xl ${feature.color} mb-4`}>
                  <Icon size={32} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
