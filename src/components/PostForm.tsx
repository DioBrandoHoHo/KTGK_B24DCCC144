import React, { useState, useEffect } from "react";
import "../styles/PostForm.css";

interface Post {
  title: string;
  author: string;
  thumbnail: string;
  description: string;
  content: string;
  category: string;
}

interface PostFormProps {
  onSubmit: (post: Post) => void;
  onCancel?: () => void;
  initialData?: Post;
}

const PostForm: React.FC<PostFormProps> = ({ onSubmit, onCancel, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author || !thumbnail || !description || !content || !category) {
      alert("Vui lòng điền đầy đủ thông tin!");
      return;
    }
    onSubmit({ title, author, thumbnail, description, content, category });
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h2>{initialData ? "✏️ Chỉnh sửa bài viết" : "📝 Thêm bài viết mới"}</h2>

      <input type="text" placeholder="Tiêu đề" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input type="text" placeholder="Tác giả" value={author} onChange={(e) => setAuthor(e.target.value)} />
      <input type="text" placeholder="URL ảnh thu nhỏ" value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
      <input type="text" placeholder="Mô tả ngắn" value={description} onChange={(e) => setDescription(e.target.value)} />
      <textarea placeholder="Nội dung bài viết" value={content} onChange={(e) => setContent(e.target.value)} />
      <input type="text" placeholder="Thể loại" value={category} onChange={(e) => setCategory(e.target.value)} />

      <div className="button-group">
        <button type="submit">{initialData ? "Lưu thay đổi" : "Đăng bài"}</button>
        {onCancel && (
          <button type="button" className="cancel-btn" onClick={onCancel}>
            Hủy
          </button>
        )}
      </div>
    </form>
  );
};

export default PostForm;
