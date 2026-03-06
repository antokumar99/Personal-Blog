import React from "react";
import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}>
      <h2>{post.title}</h2>
      <p>{post.content.substring(0, 100)}...</p>
      <Link to={`/post/${post.id}`}>Read More</Link>
    </div>
  );
}