import * as z from "zod";
export const createArticlesScema = z.object(
    {
        title: z.string()
            .nonempty("title is required")
            .min(4, "title must be more than 4 character")
            .max(200, "title must be less than 200 characters"),
        description: z.string().min(10)
    },
)

export const RegisterUserSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters long"),
    email: z.string().min(6, "Email must be at least 6 characters long").max(100).email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long")
});

export const loginUserSchema = z.object({
    email: z.string().min(6, "Email must be at least 6 characters long").max(100).email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long")
});
export const CreateCommentSchema = z.object({
    text: z.string().min(2, "Text must be at least 2 characters long").max(500, "Text must be less than 500 characters long"),
    articleId: z.number().min(1, "Invalid article ID")
});

export const UpdateUserSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters long").optional(),
    email: z.string().min(6, "Email must be at least 6 characters long").max(100).email("Invalid email address").optional(),
    password: z.string().min(6, "Password must be at least 6 characters long").optional()
});