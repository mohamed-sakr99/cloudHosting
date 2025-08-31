import { getArticles } from "@/apiCalls/articleApiCalls";
import Articlesitem from "@/components/articles/Articlesitem";
import Pagination from "@/components/articles/Pagination";
import SearchArticleInput from "@/components/articles/SearchArticleInput";
import { Article } from "@/generated/prisma/client";
import { ARTICLE_PER_PAGE } from "@/utils/constants";
import prisma from "@/utils/db";

interface ArticlesPageProps {
  searchParams: Promise<{ pageNumber?: string }>; // 👈 must be Promise
}

const ArticlesPage = async ({ searchParams }: ArticlesPageProps) => {
  // ✅ Await searchParams
  const { pageNumber = "1" } = await searchParams;

  // ✅ Fetch data
  const articles: Article[] = await getArticles(pageNumber);
  const count: number = await prisma.article.count();
  const pages = Math.ceil(count / ARTICLE_PER_PAGE);

  return (
    <section className="fix-height container mx-auto px-5">
      <SearchArticleInput />
      <div className="text-center font-bold mb-4"> Articles Page</div>

      <div className="flex items-center justify-center flex-wrap gap-7">
        {articles.map((item) => (
          <Articlesitem key={item.id} article={item} />
        ))}
      </div>

      <Pagination
        pageNumber={Number(pageNumber)}
        pages={pages}
        route="/articles"
      />
    </section>
  );
};

export default ArticlesPage;
