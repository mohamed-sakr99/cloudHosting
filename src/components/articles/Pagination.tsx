import Link from "next/link";

interface PaginationProps {
  pages: number;
  pageNumber: number;
  route: string;
}
const Pagination = ({ pages, pageNumber, route }: PaginationProps) => {
  const pagesArray: number[] = [];
  for (let i = 1; i <= pages; i++) {
    pagesArray.push(i);
  }
  return (
    <div className="flex items-center justify-center mt-4 mb-10">
      {pageNumber !== 1 && (
        <Link
          href={`${route}?pageNumber=${pageNumber - 1}`}
          className="border border-gray-700 text-gray-700 py-1 px-3 rounded-lg mx-1 cursor-pointer hover:bg-gray-700 hover:text-white transition"
        >
          prev
        </Link>
      )}

      {pagesArray.map((page) => (
        <Link
          key={page}
          href={`${route}?pageNumber=${page}`}
          className={`${pageNumber === page ? "bg-gray-700 text-white" : ""} border border-gray-700 text-gray-700 py-1 px-3 rounded-lg mx-1 cursor-pointer hover:bg-gray-700 hover:text-white transition`}
        >
          {pageNumber === page ? <strong>{page}</strong> : page}
        </Link>
      ))}
      {pageNumber !== pages && (
        <Link
          href={`${route}?pageNumber=${pageNumber + 1}`}
          className="border border-gray-700 text-gray-700 py-1 px-3 rounded-lg mx-1 cursor-pointer hover:bg-gray-700 hover:text-white transition"
        >
          next
        </Link>
      )}
    </div>
  );
};

export default Pagination;
