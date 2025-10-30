import "../styles/PostCard.css";
import React from "react";

interface PostCardProps {
  id: number;
  title: string;
  author: string;
  date: string;
  description: string;
  thumbnail: string;
  onReadMore: (id: number) => void;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({
  id,
  title,
  author,
  date,
  description,
  thumbnail,
  onReadMore,
  onDelete,
}) => {
  return (
    <div className="post-card">
      <img src={thumbnail} alt={title} className="post-thumb" />
      <h3>{title}</h3>
      <p><b>Tác giả:</b> {author}</p>
      <p><b>Ngày:</b> {date}</p>
      <p>{description.slice(0, 100)}...</p>
      <div className="post-actions">
        <button onClick={() => onReadMore(id)}>Đọc thêm</button>
        <button onClick={() => onDelete(id)}>Xóa</button>
      </div>
    </div>
  );
};

export default PostCard;
