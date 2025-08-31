import { Article } from "@/generated/prisma/client";
import { getArticlesBySearchText } from "@/apiCalls/articleApiCalls";
import Articlesitem from "@/components/articles/Articlesitem";

interface SearchArticlePageProps {
  searchParams: Promise<{ searchText?: string }>; // 👈 must be Promise + optional
}

const SearchArticlesPage = async ({ searchParams }: SearchArticlePageProps) => {
  // ✅ Await searchParams
  const { searchText = "" } = await searchParams;

  // ✅ Fetch articles
  const articles: Article[] = await getArticlesBySearchText(searchText);

  return (
    <section className="fix-height container m-auto px-5">
      {articles.length === 0 ? (
        <h1>
          No articles found with this search text:{" "}
          <span className="text-red-500 font-bold text-2xl px-5">
            {searchText}
          </span>
        </h1>
      ) : (
        <>
          <h1 className="text-2xl font-bold mb-2 mt-6 text-gray-800">
            Articles based on search text:{" "}
            <span className="ms-1 text-green-700 text-3xl font-bold">
              {searchText}
            </span>
          </h1>

          <div className="flex items-center justify-center flex-wrap gap-7">
            {articles.map((item) => (
              <Articlesitem key={item.id} article={item} />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default SearchArticlesPage;
