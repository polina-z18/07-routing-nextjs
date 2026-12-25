"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function NotesError({ error, reset }: ErrorProps) {
  return (
    <div role="alert">
      <p>Could not fetch the list of notes. {error.message}</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
