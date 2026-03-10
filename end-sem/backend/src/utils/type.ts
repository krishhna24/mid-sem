import { z } from "zod";

export const registerSchema = z.object({
    email: z.email(),
    name: z.string().optional(),
    password: z.string().min(6),
});

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().min(6),
});

export const createBlogShcema = z.object({
    title:z.string().min(3).max(25),
    content: z.string().min(10).max(1000)
})
