import { Navigate, useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import usePageTitle from '../hooks/usePageTitle';

export default function BlogDetailPage() {
  const { postId } = useParams();
  const post = blogPosts.find((entry) => entry.id === postId);

  usePageTitle(post ? post.title : 'Blog');

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="container my-4">
      <div className="mb-3">
        <small className="text-uppercase fw-semibold">{post.categoryLabel}</small>
      </div>
      <h2>{post.title}</h2>
      <p className="text-muted mb-4">Published on: {post.publishedLabel}</p>
      {post.content.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
