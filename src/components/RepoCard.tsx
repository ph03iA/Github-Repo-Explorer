'use client'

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

interface RepoCardProps {
  repository: Repository
}

export function RepoCard({ repository }: RepoCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/10 
                  hover:bg-white/15 transition-all duration-200 hover:scale-105">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold text-white truncate flex-1 mr-2">
          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-300 transition-colors"
          >
            {repository.name}
          </a>
        </h3>
        {repository.isPrivate && (
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs 
                         bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
            Private
          </span>
        )}
      </div>

      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
        {repository.description || 'No description available'}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span>{repository.stargazerCount}</span>
          </div>
          <div className="flex items-center space-x-1">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M7.707 3.293a1 1 0 010 1.414L5.414 7H11a7 7 0 017 7v2a1 1 0 11-2 0v-2a5 5 0 00-5-5H5.414l2.293 2.293a1 1 0 11-1.414 1.414L2.586 7l3.707-3.707a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            <span>{repository.forkCount}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {repository.primaryLanguage && (
          <div className="flex items-center space-x-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: repository.primaryLanguage.color }}
            />
            <span className="text-sm text-gray-300">
              {repository.primaryLanguage.name}
            </span>
          </div>
        )}
        <span className="text-xs text-gray-400">
          Updated {formatDate(repository.updatedAt)}
        </span>
      </div>

      {repository.licenseInfo && (
        <div className="mt-3 pt-3 border-t border-white/10">
          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs 
                         bg-gray-500/20 text-gray-300 border border-gray-500/30">
            {repository.licenseInfo.name}
          </span>
        </div>
      )}
    </div>
  )
}
