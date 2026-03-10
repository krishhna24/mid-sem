import type { Request,Response } from "express";
import { prisma } from "../../db";
import { createBlogShcema } from "../utils/type";


export const getAllblogs = async (req:Request,res:Response) => {
    try {
        const blogs = await prisma.blog.findMany({
            select: {
                id: true,
                title: true,
                content: true,
                author: true,
                createdAt: true
            }
            });
        return res.status(200).json({ blogs });
    } catch (error) {
        console.log("Error getAllBlogs",error);
        return res.status(500).json({ message: "Internal server error" });
    }

}

export const getBlogById = async (req:Request,res:Response) => {
    try {
        const { id } = req.params;
        if(!id || typeof id !== "string"){
            return res.status(400).json({ message: "Blog id is required" });
        }
        const blog = await prisma.blog.findUnique({
            where: { id },
            select: {
                title: true,
                content: true,
                author: true,
                createdAt: true
            }
        });

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        return res.status(200).json({ id,blog });
    } catch (error) {
        console.log("Error in getBlogById",error);
        return res.status(500).json({message:"Interal server error"});
    }
}
export const createBlog = async (req:Request,res:Response) => {
    const parseData = createBlogShcema.safeParse(req.body);
    if (!parseData.success) {
        return res.status(400).json({ message:"Validation failed" });
    }

    try {
        const { title, content } = parseData.data;
        const userId = req.userId;
        if (!userId) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        const blog = await prisma.blog.create({
            data: {
                title,
                content,
                authorId: Number(userId)
            },
            select: {
                id: true,
                title: true,
                content: true,
                authorId: true
            }
        });
        return res.status(201).json({ blog });
    } catch (error) {
        console.log("Error in createBlog",error);
        return res.status(500).json({ message: "Internal server error" });
    }
}
