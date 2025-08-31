import { Article , Comments, User} from "@/generated/prisma/client";


export type JWTpayload = {
    id: number;
    isAdmin: boolean;
    username: string;
}
export  type CommentWithUser = Comments & { user: User };

export type SingleArticle = Article & { comments: CommentWithUser[] };