'use client'

export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white"></div>
      <p className="text-white mt-4 text-lg">Loading repositories...</p>
    </div>
  )
}
