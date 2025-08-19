// app/not-found.js  (or pages/404.js)
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="max-w-3xl w-full text-center py-20">
        <div className="inline-flex items-center justify-center w-36 h-36 rounded-full bg-white shadow-lg mb-8">
          {/* simple decorative SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-20 h-20 text-rose-500"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            role="img"
          >
            <path d="M21 8V7a2 2 0 0 0-2-2h-2" />
            <path d="M3 16v1a2 2 0 0 0 2 2h2" />
            <path d="M8 3h8l4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a3 3 0 0 1 3-3z" />
            <path d="M10 11l4 4M14 11l-4 4" />
          </svg>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
          Page not found
        </h1>
        <p className="text-gray-600 max-w-xl mx-auto mb-8">
          We couldn’t find the page you were looking for. It might have been
          removed, had its name changed, or is temporarily unavailable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => router.push("/")}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-rose-600 text-white font-medium shadow hover:bg-rose-700 transition"
          >
            Go to homepage
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg border border-gray-200 bg-white text-gray-800 hover:shadow-sm transition"
          >
            Contact support
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Or try searching again — maybe the link is outdated. If you think this
          is an error, please{" "}
          <Link href="/report" className="text-rose-600 underline">
            report it
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
