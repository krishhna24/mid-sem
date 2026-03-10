// url : http://localhost:3000/blog/1

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";

interface Blog {
  title: string;
  content: string;
}

const GetBlog = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const getBlog = async () => {
      try {
        const res = await apiClient.get(`/blog/${id}`);
        setBlog(res.data.blog);
      } catch (error) {
        console.log("getBlg error", error);
      }
    };

    if (id) {
      getBlog();
    }
  }, [id]);

  if (!blog) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
    </div>
  );
};

export default GetBlog;
