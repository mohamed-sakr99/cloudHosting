import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyTokenForPage } from "@/utils/verifyToken";
import Link from "next/link";
import { ARTICLE_PER_PAGE } from "@/utils/constants";
import { getArticles } from "@/apiCalls/articleApiCalls";
import { Article } from "@/generated/prisma/client";
import Pagination from "@/components/articles/Pagination";
import DeleteArticleButton from "./DeleteArticleButton";
import prisma from "@/utils/db";

interface AdminArticleTableProps {
  searchParams: Promise<{ pageNumber?: string }>;
}

const AdminArticleTable = async ({ searchParams }: AdminArticleTableProps) => {
  const { pageNumber } = await searchParams;
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  if (!token) {
    redirect("/");
  }
  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) {
    redirect("/");
  }

  const articles: Article[] = await getArticles(pageNumber);
  const count: number = await prisma.article.count();
  const pages = Math.ceil(count / ARTICLE_PER_PAGE);
  return (
    <section className="p-5">
      <h1 className="mb-7 text-2xl font-semibold text-gray-700">Articles</h1>
      <table className="w-full text-left table">
        <thead className="border-t-2 border-b-2 border-gray-500 lg:text-xl">
          <tr>
            <th className="p-1 lg:p-2">Title</th>
            <th className="hidden lg:inline-block">Created at</th>
            <th className="p-1 lg:p-2">Actions</th>
            <th className="hidden lg:inline-block text-center">view </th>
          </tr>
        </thead>
        <tbody>
          {articles.map((article) => (
            <tr key={article.id} className="border-b border-gray-300 border-t">
              <td className="p-1 lg:p-2">{article.title}</td>
              <td className="hidden lg:inline-block text-gray-700 font-normal p-3">
                {new Date(article.createdAt).toDateString()}
              </td>
              <td className="p-1 lg:p-2">
                <Link
                  className="text-white bg-green-700 mx-2 hover:underline py-1 px-2 inline-block text-center"
                  href={`/admin/article-table/edit/${article.id}`}
                >
                  Edit
                </Link>
                <DeleteArticleButton articleId={article.id} />
              </td>
              <td className="hidden lg:inline-block p-3">
                <Link
                  className="text-blue-600 rounded-lg p-2 hover:underline"
                  href={`/articles/${article.id}`}
                >
                  Read more
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        pageNumber={Number(pageNumber)}
        pages={pages}
        route="/admin/article-table"
      />
    </section>
  );
};

export default AdminArticleTable;
