import { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogPosts';
import usePageTitle from '../hooks/usePageTitle';

export default function BlogPage() {
  usePageTitle('Blog');

  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('desc');

  const visiblePosts = blogPosts
    .filter((post) => category === 'all' || post.category === category)
    .sort((postA, postB) => {
      const dateA = new Date(postA.date);
      const dateB = new Date(postB.date);

      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });

  return (
    <div className="container my-4">
      <h2>Our Blog</h2>

      <div className="row mb-4">
        <div className="col-md-6">
          <label htmlFor="categoryFilter" className="form-label">
            Filter by Category
          </label>
          <select
            id="categoryFilter"
            className="form-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All</option>
            <option value="seo">SEO Optimization</option>
            <option value="content">Content Marketing</option>
            <option value="social">Social Media</option>
            <option value="web">Web Development</option>
          </select>
        </div>
        <div className="col-md-6">
          <label htmlFor="sortDate" className="form-label">
            Sort by
          </label>
          <select
            id="sortDate"
            className="form-select"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="desc">Newest First</option>
            <option value="asc">Oldest First</option>
          </select>
        </div>
      </div>

      <div id="blogList">
        {visiblePosts.map((post, index) => (
          <div key={post.id}>
            <div className="blog-post" data-category={post.category} data-date={post.date}>
              <h4>
                <Link to={`/blog/${post.id}`}>{post.title}</Link>
              </h4>
              <p>{post.excerpt}</p>
              <small>Published on: {post.publishedLabel}</small>
            </div>
            {index < visiblePosts.length - 1 ? <hr /> : null}
          </div>
        ))}
      </div>

      <nav>
        <ul className="pagination mt-4">
          <li className="page-item disabled">
            <a className="page-link" href="#">
              Previous
            </a>
          </li>
          <li className="page-item active">
            <a className="page-link" href="#">
              1
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              2
            </a>
          </li>
          <li className="page-item">
            <a className="page-link" href="#">
              Next
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
