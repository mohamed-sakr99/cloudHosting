import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyTokenForPage } from "@/utils/verifyToken";
import { getSingleArticleById } from "@/apiCalls/articleApiCalls";
import { Article } from "@/generated/prisma/client";
import EditArticleForm from "./EditArticleForm";

const EditArticlePage = async ({ params }: { params: Promise<{ id: string }> }) => {
  // ✅ Await the params because Next.js typed it as Promise
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get("jwtToken")?.value || "";
  if (!token) redirect("/");

  const payload = verifyTokenForPage(token);
  if (payload?.isAdmin === false) redirect("/");

  const article: Article | null = await getSingleArticleById(id);
  if (!article) redirect("/");

  return (
    <section className="fix-height flex items-center justify-center px-5 lg:px-20">
      <div className="shadow p-4 rounded w-full bg-purple-200">
        <h2 className="text-2xl font-semibold text-green-700 mb-4">Edit Article</h2>
        <EditArticleForm article={article} />
      </div>
    </section>
  );
};

export default EditArticlePage;
