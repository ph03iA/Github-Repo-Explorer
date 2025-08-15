'use client'

import { useState } from 'react'
import { useQuery, gql } from '@apollo/client'
import { SearchBar } from './SearchBar'
import { RepoCard } from './RepoCard'
import { LoadingSpinner } from './LoadingSpinner'
import { ErrorMessage } from './ErrorMessage'

const GET_REPOSITORIES = gql`
  query GetRepositories($first: Int!) {
    viewer {
      name
      login
      avatarUrl
      repositories(first: $first, orderBy: {field: UPDATED_AT, direction: DESC}) {
        totalCount
        nodes {
          id
          name
          description
          stargazerCount
          forkCount
          updatedAt
          createdAt
          primaryLanguage {
            name
            color
          }
          url
          isPrivate
          licenseInfo {
            name
          }
        }
      }
    }
  }
`

interface Repository {
  id: string
  name: string
  description: string
  stargazerCount: number
  forkCount: number
  updatedAt: string
  createdAt: string
  primaryLanguage: {
    name: string
    color: string
  } | null
  url: string
  isPrivate: boolean
  licenseInfo: {
    name: string
  } | null
}

interface ViewerData {
  viewer: {
    name: string
    login: string
    avatarUrl: string
    repositories: {
      totalCount: number
      nodes: Repository[]
    }
  }
}

export function RepoList() {
  const [searchTerm, setSearchTerm] = useState('')
  const { loading, error, data } = useQuery<ViewerData>(GET_REPOSITORIES, {
    variables: { first: 20 }
  })

  if (loading) return <LoadingSpinner />
  if (error) return <ErrorMessage error={error.message} />

  const repositories = data?.viewer.repositories.nodes || []
  const filteredRepos = repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="max-w-6xl mx-auto">
      {data?.viewer && (
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-8">
          <div className="flex items-center space-x-4">
            <img
              src={data.viewer.avatarUrl}
              alt={data.viewer.name}
              className="w-16 h-16 rounded-full border-2 border-white/20"
            />
            <div>
              <h2 className="text-2xl font-bold text-white">{data.viewer.name}</h2>
              <p className="text-gray-300">@{data.viewer.login}</p>
              <p className="text-sm text-gray-400">
                {data.viewer.repositories.totalCount} repositories
              </p>
            </div>
          </div>
        </div>
      )}

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="mb-4">
        <p className="text-gray-300 text-sm">
          Showing {filteredRepos.length} of {repositories.length} repositories
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRepos.map((repo) => (
          <RepoCard key={repo.id} repository={repo} />
        ))}
      </div>

      {filteredRepos.length === 0 && searchTerm && (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">
            No repositories found matching "{searchTerm}"
          </p>
        </div>
      )}
    </div>
  )
}
