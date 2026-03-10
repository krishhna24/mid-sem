// url : http://localhost:3000/

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient } from "@/lib/axios-instance";

interface Blog {
  id: string;
  title: string;
  content: string;
}

const Home = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getBlogs = async () => {
      try {
        const res = await apiClient.get("/blogs/all");
        setBlogs(res.data.blogs);
      } catch (error) {
        console.log("Error in home", error);
      }
    };

    getBlogs();
  }, []);

  return (
    <div>
      <h1>All Blogs</h1>

      <button onClick={() => navigate("/create")}>
        Create Blog
      </button>

      <div>
        {blogs.map((blog) => (
          <div key={blog.id}>
            <h3 onClick={() => navigate(`/blogs/${blog.id}`)}>
              {blog.title}
            </h3>
            <p>{blog.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
