'use client'

import { ArrowRight, Play } from 'lucide-react'

interface HeroProps {
  setActiveSection: (section: string) => void
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section className="bg-gradient-to-br from-primary-500 via-primary-600 to-secondary-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Learn Guaraní with Confidence
              </h1>
              <p className="text-xl md:text-2xl text-primary-50">
                Master one of South America's most beautiful indigenous languages through interactive lessons, cultural immersion, and community support.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setActiveSection('lessons')}
                className="btn bg-white text-primary-600 hover:bg-primary-50 flex items-center justify-center space-x-2 focus:ring-white"
                aria-label="Start learning Guaraní"
              >
                <span>Start Learning</span>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
              <button
                className="btn bg-primary-700 hover:bg-primary-800 flex items-center justify-center space-x-2 focus:ring-white"
                aria-label="Watch introduction video"
              >
                <Play size={20} aria-hidden="true" />
                <span>Watch Intro</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary-400">
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-primary-100">Lessons</div>
              </div>
              <div>
                <div className="text-3xl font-bold">1000+</div>
                <div className="text-primary-100">Words</div>
              </div>
              <div>
                <div className="text-3xl font-bold">5K+</div>
                <div className="text-primary-100">Learners</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div className="hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
              <div className="relative p-8 space-y-6">
                {/* Language Feature Cards */}
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 transform hover:scale-105 transition-transform">
                  <div className="text-2xl font-bold mb-2">Mba'éichapa</div>
                  <div className="text-primary-50">How are you?</div>
                  <button
                    className="mt-3 p-2 bg-white/30 rounded-full hover:bg-white/40 transition-colors"
                    aria-label="Play pronunciation of Mba'éichapa"
                  >
                    <Play size={20} aria-hidden="true" />
                  </button>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 transform hover:scale-105 transition-transform">
                  <div className="text-2xl font-bold mb-2">Aguyjé</div>
                  <div className="text-primary-50">Thank you</div>
                  <button
                    className="mt-3 p-2 bg-white/30 rounded-full hover:bg-white/40 transition-colors"
                    aria-label="Play pronunciation of Aguyjé"
                  >
                    <Play size={20} aria-hidden="true" />
                  </button>
                </div>
                <div className="bg-white/20 backdrop-blur-md rounded-2xl p-6 transform hover:scale-105 transition-transform">
                  <div className="text-2xl font-bold mb-2">Jajoecha peve</div>
                  <div className="text-primary-50">See you later</div>
                  <button
                    className="mt-3 p-2 bg-white/30 rounded-full hover:bg-white/40 transition-colors"
                    aria-label="Play pronunciation of Jajoecha peve"
                  >
                    <Play size={20} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
