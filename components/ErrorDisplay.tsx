// Error component for displaying errors

interface ErrorDisplayProps {
  error: string;
}

export default function ErrorDisplay({ error }: ErrorDisplayProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-red-50 to-pink-50 dark:from-zinc-900 dark:via-red-900/20 dark:to-pink-900/20">
      <div className="text-center animate-scale-in p-6 bg-white dark:bg-zinc-800 rounded-xl shadow-lg border border-red-200 dark:border-red-800">
        <div className="text-4xl mb-4">⚠️</div>
        <div className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">Error</div>
        <div className="text-sm text-zinc-600 dark:text-zinc-400">{error}</div>
      </div>
    </div>
  );
}

