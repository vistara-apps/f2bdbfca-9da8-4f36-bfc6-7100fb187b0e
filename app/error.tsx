'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center container">
        <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white font-bold text-xl">!</span>
        </div>
        <h2 className="heading text-text-primary mb-2">Something went wrong!</h2>
        <p className="body text-text-secondary mb-6">
          We encountered an error while loading RallyUp. Please try again.
        </p>
        <div className="space-y-3">
          <button
            onClick={reset}
            className="btn-primary"
          >
            Try Again
          </button>
          <div className="text-sm text-text-secondary">
            Error: {error.message}
          </div>
        </div>
      </div>
    </div>
  );
}
