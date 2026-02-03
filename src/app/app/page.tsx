import Link from 'next/link'

export default function AppPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">Voice Agent</h1>
          <Link
            href="/"
            className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            Back to Home
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <div className="flex flex-col items-center justify-center space-y-6">
            <div className="w-32 h-32 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center">
              <svg
                className="w-16 h-16 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-center">
              Voice agent interface coming soon.
              <br />
              Click the microphone to start a conversation.
            </p>

            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-full font-semibold hover:from-purple-700 hover:to-blue-600 transition-all duration-200 shadow-lg hover:shadow-xl">
              Start Conversation
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
