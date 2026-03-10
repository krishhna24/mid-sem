import { Route, Routes, useNavigate } from "react-router-dom";
import { Signin } from "./components/pages/Signin";
import { Signup } from "./components/pages/Signup";
import Home from "./components/pages/Home";
import GetBlog from "./components/pages/GetBlog";
import CreateBlog from "./components/pages/CreateBlog";
import { apiClient } from "./lib/axios-instance";

export function App() {
  const navigate = useNavigate();

const handler = async (title: string, content: string) => {
  try {
    console.log("Sending blog:", { title, content });

    const res = await apiClient.post("/blogs/new", { title, content });

    console.log("Response:", res);
    navigate("/");
  } catch (err) {
    console.log("Error creating blog", err);
  }
};

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/blog/:id" element={<GetBlog />} />
      <Route path="/create" element={<CreateBlog handler={handler} />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<div>Page not found</div>} />
    </Routes>
  );
}

export default App;
