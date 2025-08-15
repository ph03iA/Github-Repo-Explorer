'use client'

import { RepoList } from '@/components/RepoList'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            GitHub Repository Explorer
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover and explore GitHub repositories using the power of GraphQL
          </p>
        </div>
        <RepoList />
      </div>
    </main>
  )
}
