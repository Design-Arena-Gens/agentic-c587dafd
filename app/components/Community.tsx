'use client'

import { useState } from 'react'
import { MessageSquare, ThumbsUp, Reply, Send, Users, TrendingUp } from 'lucide-react'

export default function Community() {
  const [newPost, setNewPost] = useState('')
  const [activeTab, setActiveTab] = useState<'discussions' | 'practice'>('discussions')

  const discussions = [
    {
      id: 1,
      author: 'María González',
      avatar: 'MG',
      time: '2 hours ago',
      title: 'Tips for remembering verb conjugations?',
      content: 'I\'m struggling to remember all the verb conjugations in Guaraní. Does anyone have tips or mnemonics that helped them?',
      likes: 15,
      replies: 8,
      tags: ['Grammar', 'Tips']
    },
    {
      id: 2,
      author: 'Carlos Benítez',
      avatar: 'CB',
      time: '5 hours ago',
      title: 'Practice partner for conversation?',
      content: 'Looking for someone to practice speaking Guaraní with. I\'m at intermediate level. Anyone interested?',
      likes: 23,
      replies: 12,
      tags: ['Practice', 'Speaking']
    },
    {
      id: 3,
      author: 'Ana Silva',
      avatar: 'AS',
      time: '1 day ago',
      title: 'Beautiful Guaraní poetry recommendations',
      content: 'I\'d love to explore Guaraní literature and poetry. Can anyone recommend some good pieces for intermediate learners?',
      likes: 31,
      replies: 15,
      tags: ['Culture', 'Literature']
    }
  ]

  const practiceTopics = [
    { title: 'Daily Greetings Challenge', participants: 45, active: true },
    { title: 'Describe Your Day in Guaraní', participants: 32, active: true },
    { title: 'Food Vocabulary Exchange', participants: 28, active: false },
    { title: 'Cultural Traditions Discussion', participants: 56, active: true }
  ]

  const topContributors = [
    { name: 'Pedro Ramírez', points: 2450, rank: 1, avatar: 'PR' },
    { name: 'Lucía Torres', points: 2180, rank: 2, avatar: 'LT' },
    { name: 'Diego Martínez', points: 1920, rank: 3, avatar: 'DM' },
    { name: 'Sofia López', points: 1755, rank: 4, avatar: 'SL' }
  ]

  return (
    <section className="py-20 bg-gray-50 min-h-screen" aria-labelledby="community-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 id="community-heading" className="text-4xl font-bold text-gray-900 mb-4">
            Community Forum
          </h2>
          <p className="text-xl text-gray-600">
            Connect with fellow learners, practice together, and get your questions answered.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tab Navigation */}
            <div className="card p-2 flex space-x-2">
              <button
                onClick={() => setActiveTab('discussions')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'discussions'
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <MessageSquare className="inline mr-2" size={20} aria-hidden="true" />
                Discussions
              </button>
              <button
                onClick={() => setActiveTab('practice')}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === 'practice'
                    ? 'bg-primary-500 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Users className="inline mr-2" size={20} aria-hidden="true" />
                Practice Groups
              </button>
            </div>

            {activeTab === 'discussions' ? (
              <>
                {/* New Post */}
                <div className="card p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Start a Discussion
                  </h3>
                  <textarea
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    placeholder="Ask a question or share your thoughts..."
                    className="input min-h-[100px] resize-none mb-4"
                    aria-label="New discussion content"
                  />
                  <div className="flex justify-between items-center">
                    <div className="flex gap-2">
                      <span className="text-sm text-gray-500">Add tags:</span>
                      <button className="text-sm px-3 py-1 bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200">
                        + Grammar
                      </button>
                      <button className="text-sm px-3 py-1 bg-primary-100 text-primary-700 rounded-full hover:bg-primary-200">
                        + Vocabulary
                      </button>
                    </div>
                    <button className="btn-primary flex items-center space-x-2">
                      <span>Post</span>
                      <Send size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Discussion List */}
                {discussions.map((discussion) => (
                  <article key={discussion.id} className="card p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {discussion.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-semibold text-gray-900">
                            {discussion.author}
                          </span>
                          <span className="text-gray-500 text-sm">•</span>
                          <span className="text-gray-500 text-sm">{discussion.time}</span>
                        </div>
                        <h4 className="text-xl font-semibold text-gray-900 mb-2">
                          {discussion.title}
                        </h4>
                        <p className="text-gray-600 mb-4">
                          {discussion.content}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {discussion.tags.map((tag, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-3 py-1 bg-primary-100 text-primary-700 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center space-x-6 text-gray-500">
                          <button className="flex items-center space-x-2 hover:text-primary-600 transition-colors">
                            <ThumbsUp size={18} aria-hidden="true" />
                            <span>{discussion.likes}</span>
                          </button>
                          <button className="flex items-center space-x-2 hover:text-primary-600 transition-colors">
                            <Reply size={18} aria-hidden="true" />
                            <span>{discussion.replies} replies</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </>
            ) : (
              <div className="space-y-4">
                {practiceTopics.map((topic, idx) => (
                  <div key={idx} className="card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="text-xl font-semibold text-gray-900">
                            {topic.title}
                          </h4>
                          {topic.active && (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 mb-4">
                          {topic.participants} participants
                        </p>
                        <button className="btn-outline">
                          Join Group
                        </button>
                      </div>
                      <Users className="text-primary-500" size={32} aria-hidden="true" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Community Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Total Members</span>
                  <span className="text-2xl font-bold text-primary-600">5,234</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Active Today</span>
                  <span className="text-2xl font-bold text-secondary-600">342</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Discussions</span>
                  <span className="text-2xl font-bold text-primary-600">1,829</span>
                </div>
              </div>
            </div>

            {/* Top Contributors */}
            <div className="card p-6">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="text-primary-600" size={24} aria-hidden="true" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Top Contributors
                </h3>
              </div>
              <div className="space-y-3">
                {topContributors.map((contributor) => (
                  <div
                    key={contributor.rank}
                    className="flex items-center space-x-3 p-3 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg"
                  >
                    <div className="text-xl font-bold text-primary-600 w-8">
                      #{contributor.rank}
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 text-white rounded-full flex items-center justify-center font-bold">
                      {contributor.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-gray-900 truncate">
                        {contributor.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {contributor.points.toLocaleString()} points
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Community Guidelines
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  Be respectful and supportive
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  Stay on topic
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  Help others learn
                </li>
                <li className="flex items-start">
                  <span className="text-primary-500 mr-2">•</span>
                  Share your knowledge
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
