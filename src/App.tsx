import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";
import NavBar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { Post } from "./types";

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Bí quyết học React nhanh",
      author: "Đinh Quang Huy",
      thumbnail: "https://i.imgur.com/lYH2N2Q.png",
      description: "Chia sẻ kinh nghiệm học React từ con số 0.",
      content: "Để học React hiệu quả, bạn cần nắm chắc JavaScript trước...",
      category: "Học lập trình",
      date: "2025-10-30",
    },
    {
      id: 2,
      title: "TypeScript có gì hay?",
      author: "Nguyễn Văn A",
      thumbnail: "https://i.imgur.com/ENZzLqk.png",
      description: "Tại sao nên dùng TypeScript thay vì JavaScript?",
      content: "TypeScript giúp giảm lỗi, tăng năng suất và dễ bảo trì hơn...",
      category: "Công nghệ",
      date: "2025-10-29",
    },
  ]);

  // 🧩 Thêm bài viết mới
  const handleAddPost = (newPost: Omit<Post, "id" | "date">) => {
    const post: Post = {
      id: posts.length + 1,
      date: new Date().toISOString().split("T")[0],
      ...newPost,
    };
    setPosts([post, ...posts]);
  };

  // 🧩 Cập nhật bài viết
  const handleUpdatePost = (id: number, updated: Omit<Post, "id" | "date">) => {
    setPosts(
      posts.map((p) =>
        p.id === id ? { ...p, ...updated, date: new Date().toISOString().split("T")[0] } : p
      )
    );
  };

  // 🧩 Xóa bài viết
  const handleDeletePost = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <Router>
      <NavBar />
      <div className="container">
        <Routes>
          <Route
  path="/"
  element={<PostList posts={posts} onDelete={handleDeletePost} />}
/>

          <Route
            path="/posts/:id"
            element={<PostDetailWrapper posts={posts} onDelete={handleDeletePost} />}
          />
          <Route
            path="/create"
            element={<CreatePostWrapper onAdd={handleAddPost} />}
          />
          <Route
            path="/edit/:id"
            element={<EditPostWrapper posts={posts} onUpdate={handleUpdatePost} />}
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;

// ========================
// 📦 Component phụ trợ
// ========================

// 📄 Hiển thị chi tiết bài viết
const PostDetailWrapper: React.FC<{
  posts: Post[];
  onDelete: (id: number) => void;
}> = ({ posts, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết!</p>;

  return (
    <PostDetail
      post={post}
      onDelete={() => {
        onDelete(post.id);
        navigate("/");
      }}
    />
  );
};

// 📝 Tạo bài viết mới
const CreatePostWrapper: React.FC<{ onAdd: (p: any) => void }> = ({ onAdd }) => {
  const navigate = useNavigate();

  return (
    <PostForm
      onSubmit={(data) => {
        onAdd(data);
        navigate("/");
      }}
      onCancel={() => navigate("/")}
    />
  );
};

// ✏️ Chỉnh sửa bài viết
const EditPostWrapper: React.FC<{
  posts: Post[];
  onUpdate: (id: number, updated: any) => void;
}> = ({ posts, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết để chỉnh sửa!</p>;

  return (
    <PostForm
      initialData={post}
      onSubmit={(data) => {
        onUpdate(post.id, data);
        navigate(`/posts/${post.id}`);
      }}
      onCancel={() => navigate(`/posts/${post.id}`)}
    />
  );
};
