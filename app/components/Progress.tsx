'use client'

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Trophy, Award, Target, TrendingUp, Calendar, Flame } from 'lucide-react'

export default function Progress() {
  const weeklyProgress = [
    { day: 'Mon', minutes: 25, words: 15 },
    { day: 'Tue', minutes: 40, words: 28 },
    { day: 'Wed', minutes: 35, words: 22 },
    { day: 'Thu', minutes: 50, words: 35 },
    { day: 'Fri', minutes: 30, words: 20 },
    { day: 'Sat', minutes: 45, words: 30 },
    { day: 'Sun', minutes: 38, words: 25 },
  ]

  const skillProgress = [
    { skill: 'Vocabulary', value: 68, color: '#4CAF50' },
    { skill: 'Grammar', value: 45, color: '#8BC34A' },
    { skill: 'Listening', value: 52, color: '#43A047' },
    { skill: 'Speaking', value: 40, color: '#66BB6A' },
  ]

  const badges = [
    { name: 'First Steps', description: 'Complete your first lesson', earned: true, icon: '🎯' },
    { name: 'Week Warrior', description: '7 day learning streak', earned: true, icon: '🔥' },
    { name: 'Vocabulary Master', description: 'Learn 100 words', earned: true, icon: '📚' },
    { name: 'Grammar Guru', description: 'Complete all grammar lessons', earned: false, icon: '✨' },
    { name: 'Conversation Pro', description: 'Complete 50 speaking exercises', earned: false, icon: '💬' },
    { name: 'Culture Explorer', description: 'Read all cultural notes', earned: false, icon: '🌎' },
  ]

  const recentAchievements = [
    { title: 'Completed "Numbers and Counting"', date: '2 hours ago', points: 50 },
    { title: 'Learned 25 new words', date: 'Yesterday', points: 25 },
    { title: 'Maintained 7-day streak', date: '2 days ago', points: 100 },
  ]

  return (
    <section className="py-20 bg-gray-50 min-h-screen" aria-labelledby="progress-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 id="progress-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Your Progress
          </h2>
          <p className="text-xl text-gray-600">
            Track your learning journey and celebrate your achievements.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <Flame className="text-orange-500" size={32} aria-hidden="true" />
              <span className="text-3xl font-bold text-gray-900">7</span>
            </div>
            <h3 className="text-gray-600 font-medium">Day Streak</h3>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <Trophy className="text-yellow-500" size={32} aria-hidden="true" />
              <span className="text-3xl font-bold text-gray-900">1,250</span>
            </div>
            <h3 className="text-gray-600 font-medium">Total Points</h3>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <Target className="text-primary-500" size={32} aria-hidden="true" />
              <span className="text-3xl font-bold text-gray-900">8/15</span>
            </div>
            <h3 className="text-gray-600 font-medium">Lessons Completed</h3>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="text-blue-500" size={32} aria-hidden="true" />
              <span className="text-3xl font-bold text-gray-900">263</span>
            </div>
            <h3 className="text-gray-600 font-medium">Minutes This Week</h3>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Activity Chart */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Weekly Study Time</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutes" fill="#4CAF50" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Words Learned Chart */}
          <div className="card p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Words Learned This Week</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="words" stroke="#8BC34A" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Progress */}
        <div className="card p-6 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Skill Progress</h3>
          <div className="space-y-6">
            {skillProgress.map((skill) => (
              <div key={skill.skill}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{skill.skill}</span>
                  <span className="text-primary-600 font-semibold">{skill.value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${skill.value}%`,
                      backgroundColor: skill.color
                    }}
                    role="progressbar"
                    aria-valuenow={skill.value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${skill.skill} progress`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Badges & Achievements */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Badges */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Award className="text-primary-600" size={28} aria-hidden="true" />
              <h3 className="text-xl font-semibold text-gray-900">Badges</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {badges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    badge.earned
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <h4 className="font-semibold text-gray-900 mb-1">{badge.name}</h4>
                  <p className="text-sm text-gray-600">{badge.description}</p>
                  {badge.earned && (
                    <span className="inline-block mt-2 text-xs font-medium text-primary-600">
                      Earned ✓
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="text-primary-600" size={28} aria-hidden="true" />
              <h3 className="text-xl font-semibold text-gray-900">Recent Achievements</h3>
            </div>
            <div className="space-y-4">
              {recentAchievements.map((achievement, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between p-4 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg"
                >
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600">{achievement.date}</p>
                  </div>
                  <div className="text-primary-600 font-bold text-lg">
                    +{achievement.points}
                  </div>
                </div>
              ))}
            </div>

            {/* Leaderboard Rank */}
            <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border-2 border-yellow-300">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-1">Your Rank</p>
                  <p className="text-3xl font-bold text-yellow-700">#127</p>
                </div>
                <Trophy className="text-yellow-500" size={48} aria-hidden="true" />
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Out of 5,234 learners
              </p>
            </div>
          </div>
        </div>

        {/* Personalized Learning Path */}
        <div className="card p-8 mt-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6">Your Learning Path</h3>
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                ✓
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Beginner Level</h4>
                <p className="text-sm text-gray-600">8 lessons completed</p>
              </div>
              <span className="text-green-600 font-semibold">100%</span>
            </div>

            <div className="flex items-center">
              <div className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold mr-4">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Intermediate Level</h4>
                <p className="text-sm text-gray-600">2 of 10 lessons completed</p>
              </div>
              <span className="text-primary-600 font-semibold">20%</span>
            </div>

            <div className="flex items-center opacity-50">
              <div className="w-10 h-10 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold mr-4">
                🔒
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">Advanced Level</h4>
                <p className="text-sm text-gray-600">Unlocks after intermediate completion</p>
              </div>
              <span className="text-gray-500 font-semibold">0%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
