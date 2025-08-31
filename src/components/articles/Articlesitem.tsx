// import { Article } from "@/utils/types";
import Link from "next/link";
import { Article } from "@/generated/prisma/client";
;


interface ArticlesItemProps {
  article: Article;
}
const Articlesitem = ({ article }: ArticlesItemProps) => {
  return (
    <div
      className="mt-5 p-5 rounded-lg shadow-lg border-2 border-gray-400 hover:bg-slate-200 w-full md:w-2/5 lg:w-1/4"
      key={article.id}
    >
      <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{article.title}</h3>
      <p className="p-1 my-2 text-xl text-gray-600 line-clamp-2">
        {article.description}
      </p>
      <Link
        href={`/articles/${article.id}`}
        className="text-xl text-purple-700 bg-blue-200  hover:text-white-950  hover:bg-purple-950  text-center p-2 rounded-lg w-full block"
      >
        Read more
      </Link>
    </div>
  );
};

export default Articlesitem;
