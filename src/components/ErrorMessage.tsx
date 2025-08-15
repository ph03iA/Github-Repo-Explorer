'use client'

interface ErrorMessageProps {
  error: string
}

export function ErrorMessage({ error }: ErrorMessageProps) {
  const isTokenError = error.includes('401') || error.includes('Unauthorized') || error.includes('Bad credentials')
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-red-500/10 backdrop-blur-sm rounded-lg p-6 border border-red-500/20">
        <div className="flex items-center space-x-3 mb-4">
          <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-xl font-semibold text-red-400">
            {isTokenError ? 'Authentication Error' : 'Error Loading Repositories'}
          </h2>
        </div>
        
        <p className="text-red-300 mb-4">
          {isTokenError 
            ? 'Please check your GitHub personal access token configuration.'
            : 'There was an error loading your repositories.'
          }
        </p>
        
        <div className="bg-red-900/20 rounded p-3 mb-4">
          <code className="text-red-200 text-sm break-all">{error}</code>
        </div>

        {isTokenError && (
          <div className="text-sm text-red-300">
            <p className="mb-2">To fix this:</p>
            <ol className="list-decimal list-inside space-y-1 ml-4">
              <li>Create a GitHub Personal Access Token</li>
              <li>Add it to your <code className="bg-red-900/30 px-1 rounded">.env.local</code> file</li>
              <li>Restart the development server</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}
