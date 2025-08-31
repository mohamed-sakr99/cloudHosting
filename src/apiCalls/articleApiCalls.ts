import { Article } from "@/generated/prisma/client";
import { DOMAIN } from "@/utils/constants";
import { SingleArticle } from "@/utils/types";
// get articles api method based on number page 
export async function getArticles(pageNumber: string | undefined): Promise<Article[]> {
    const response = await fetch(
        `${DOMAIN}/api/articles?pageNumber=${pageNumber}`, {cache: 'no-store'}
    );
    if (!response.ok) {
        throw new Error("Failed to fetch articles");
    }
    return response.json();
}
// get articles count api method 
export async function getArticlesCount(): Promise<number> {
    const response = await fetch(
        `${DOMAIN}/api/articles/count`, {cache: 'no-store'}
    );
    if (!response.ok) {
        throw new Error("Failed to fetch articles count");
    }
    const { count } = await response.json() as { count: number };
    return count;
}

// get articles api method based on SEARCH TEXT 
export async function getArticlesBySearchText(searchText: string): Promise<Article[]> {
    const response = await fetch(
        `${DOMAIN}/api/articles/search?searchText=${searchText}`
    );
    if (!response.ok) {
        throw new Error("Failed to fetch articles");
    }
    return response.json();
}

// get single article by id 

export async function getSingleArticleById(articleId: string) : Promise<SingleArticle > {
    const response = await fetch(`${DOMAIN}/api/articles/${articleId}`, {cache: 'no-store'});
    if (!response.ok) {
        throw new Error("Failed to fetch single article");
    }
    return response.json()
}
