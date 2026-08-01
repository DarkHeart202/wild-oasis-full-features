"use client";

import { useRouter } from "next/navigation";

export default function Error({ reset, error }) {
  const router = useRouter();
  return (
    <main className="flex justify-center items-center flex-col gap-6 relative pt-8">
      <h1 className="text-3xl font-semibold">Something went wrong!</h1>
      <p className="text-lg">{error.message}</p>

      <button
        className="inline-block bg-accent-500 text-primary-800 px-6 py-3 text-lg"
        onClick={reset}
      >
        Try again
      </button>
      <button
        onClick={() => router.back()}
        className="absolute top-7 left-6 group flex items-center gap-2 bg-primary-800 text-primary-200 px-4 py-2.5 rounded-md hover:bg-primary-700 hover:text-primary-100 transition-all duration-300 shadow-md"
      >
        <span className="text-lg transition-transform duration-300 group-hover:-translate-x-1">
          &larr;
        </span>
        <span className="font-medium text-sm">Go back</span>
      </button>
    </main>
  );
}
