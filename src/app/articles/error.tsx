"use client"

import Link from "next/link"
interface ErrorPageProps {
    error: Error;
    reset: () => void;
}
const ArticlesErrorPage = ({ error, reset }: ErrorPageProps) => {
  return (
    <div className="pt-7 text-center">
        <p>this custom error from articles Error Page</p>
        <div className="text-red-600  text-3xl font-bold">
            some thing went wrong
        </div>
        <h2>
            {error.message}
        </h2>
        <button onClick={() => reset()} className="mt-4 bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded" style={{ cursor: "pointer" }} >
            try again
        </button>
        <Link href="/" className="text-blue-500 underline mt-4 block">
        Go to Home Page
        </Link>
    </div>
  )
}

export default ArticlesErrorPage