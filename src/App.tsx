
import { useQuery } from "@tanstack/react-query";
import { getAllBlogs, Blog } from "./api/blogs";
import "./App.css";

function App() {
  const { data, isLoading, isError } = useQuery<Blog[]>({
    queryKey: ["blogs"],
    queryFn: getAllBlogs,
  });

  if (isLoading) {
    return <h2>Loading blogs...</h2>;
  }

  if (isError) {
    return <h2>Error loading blogs</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>CA Monk Blog Application</h1>

      {data?.map((blog) => (
        <div
          key={blog.id}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "6px",
          }}
        >
          <h2>{blog.title}</h2>
          <p>{blog.description}</p>

          <strong>Categories:</strong>
          <ul>
            {blog.category.map((cat, index) => (
              <li key={index}>{cat}</li>
            ))}
          </ul>

          <small>Published on: {blog.date}</small>
        </div>
      ))}
    </div>
  );
}

export default App;
