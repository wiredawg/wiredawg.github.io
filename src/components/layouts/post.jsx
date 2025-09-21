import React from 'react';
import BaseLayout from './base';

export default function PostLayout({ title, content, page }) {
  return (
    <BaseLayout title={title}>
      <article className="post">
        <h1>{title}</h1>
        <div className="post-content" dangerouslySetInnerHTML={{ __html: content }} />
        <div className="post-meta">
          <p>Posted on {new Date(page.date).toLocaleDateString()}</p>
        </div>
      </article>
    </BaseLayout>
  );
}
