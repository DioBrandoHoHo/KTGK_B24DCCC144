import React from "react";
import PostCard from "./PostCard";
import { useNavigate } from "react-router-dom";
import { Post } from "../types";

interface PostListProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="post-list">
      <h2>Tổng số bài viết: {posts.length}</h2>
      <button onClick={() => navigate("/create")}>✍️ Viết bài mới</button>

      <div className="grid">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            {...post}
            onReadMore={(id) => navigate(`/posts/${id}`)}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;
