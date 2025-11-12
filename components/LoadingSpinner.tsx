// Loading component for better UX during data fetching

export default function LoadingSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-blue-50 to-purple-50 dark:from-zinc-900 dark:via-blue-900/20 dark:to-purple-900/20">
      <div className="text-center animate-fade-in">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-transparent border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin-slow"></div>
        </div>
        <div className="text-lg font-medium text-zinc-600 dark:text-zinc-400 animate-pulse-slow">
          Loading timezones...
        </div>
      </div>
    </div>
  );
}

