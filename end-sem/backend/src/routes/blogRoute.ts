import express from "express";
import { authMiddleware } from "../middlwares/authMiddleware";
import { createBlog, getAllblogs, getBlogById } from "../controller/blogController";

export const blogRoute = express.Router();

blogRoute.post("/new",authMiddleware,createBlog)
blogRoute.get("/all",authMiddleware,getAllblogs)
blogRoute.get("/:id",authMiddleware,getBlogById)
