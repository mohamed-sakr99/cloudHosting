import { getSingleArticleById } from "@/apiCalls/articleApiCalls";
import AddCommentsForm from "@/components/commnets/AddCommentsForm";
import CommentItem from "@/components/commnets/CommentItem";
import { SingleArticle } from "@/utils/types";
import { cookies } from "next/headers";
import { verifyTokenForPage } from "@/utils/verifyToken";

interface SingleArticlePageProps {
  params: Promise<{ id: string }>; // 👈 Next.js v15 requires Promise here
}

const SingleArticlePage = async ({ params }: SingleArticlePageProps) => {
  // ✅ Await the params
  const { id } = await params;

  // ✅ cookies() is async
  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  const payload = token ? verifyTokenForPage(token) : null;

  // ✅ Fetch the article
  const article: SingleArticle  = await getSingleArticleById(id);

  return (
    <section className="fix-height container m-auto w-full px-5 pt-8 md:w-3/4">
      <div className="bg-white p-5 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-gray-700 mb-4 mt-1">
          {article.title}
        </h1>
        <h4>{new Date(article.createdAt).toDateString()}</h4>
        <p>{article.description}</p>
      </div>

      <div className="mt-7 bg-gray-700 p-5 rounded-lg text-white">
        {payload ? (
          <AddCommentsForm articleId={article.id} />
        ) : (
          <p>You need to be logged in to add comments</p>
        )}
      </div>

      <h4 className="text-2xl text-gray-700 mt-5 mb-3 font-semibold">
        Comments
      </h4>
      {article.comments.map((c) => (
        <CommentItem key={c.id} comment={c} userId={payload?.id} />
      ))}
    </section>
  );
};

export default SingleArticlePage;
