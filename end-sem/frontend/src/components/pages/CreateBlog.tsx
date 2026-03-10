// url : http://localhost:3000/Create

import React, { useState } from "react";
import { Button } from "../ui/button";

interface CreateBlogProps {
  handler: (title: string, content: string) => void;
}

const CreateBlog = ({ handler }: CreateBlogProps) => {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handler(title, content);
    setTitle("");
    setContent("");
  };

  console.log(1)

  return (
    <div className="flex ">
      <form
        onSubmit={handleSubmit}
      >
        <input
          value={title}
          placeholder="Add title..."
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          value={content}
          placeholder="Add contentb..."
          onChange={(e) => setContent(e.target.value)}
        />

        <Button type="submit">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default CreateBlog;
