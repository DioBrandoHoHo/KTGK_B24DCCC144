import React from "react";
import { Post } from "../types";
import { useNavigate } from "react-router-dom";

interface PostDetailProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ post, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p><b>Tác giả:</b> {post.author}</p>
      <p><b>Ngày đăng:</b> {post.date}</p>
      <img src={post.thumbnail} alt={post.title} style={{ width: "60%", borderRadius: "8px" }} />
      <p><b>Thể loại:</b> {post.category}</p>
      <p style={{ marginTop: "20px" }}>{post.content}</p>

      <div className="actions">
        <button onClick={() => navigate("/")}>Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
        <button onClick={() => onDelete(post.id)}>Xóa bài viết</button>
      </div>
    </div>
  );
};

export default PostDetail;
