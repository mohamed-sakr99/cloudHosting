import Link from "next/link"

const NotFoundPage = () => {
  return (
    <section className="fix-height flex justify-center items-center flex-col" >
        <h1 className="text-6xl font-bold text-gray-800">404</h1>
        <p className="text-gray-600 text-3xl mt-2 mb-5">Page Not Found</p>
        <Link className="text-xl text-blue-500 underline"  href="/">Go to Home Page </Link>
    </section>
  )
}

export default NotFoundPage