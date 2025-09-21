import React from 'react';

export default function PostList({ posts }) {
  return (
    <div className="posts-list">
      <h1>Welcome to The Tin Can Report</h1>
      <div className="list-group">
        {posts.map((post) => (
          <a
            key={post.url}
            href={post.url}
            className="list-group-item list-group-item-action"
          >
            <div className="d-flex w-100 justify-content-between">
              <h5 className="mb-1">{post.data.title}</h5>
              <small>{new Date(post.date).toLocaleDateString()}</small>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
