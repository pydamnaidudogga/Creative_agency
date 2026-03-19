import { Navigate, Route, Routes } from 'react-router-dom';
import SiteFooter from './components/layout/SiteFooter';
import SiteNavbar from './components/layout/SiteNavbar';
import useScrollToHash from './hooks/useScrollToHash';
import { blogPosts } from './data/blogPosts';
import AboutPage from './pages/AboutPage';
import BlogDetailPage from './pages/BlogDetailPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';

function RouteEffects() {
  useScrollToHash();
  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <SiteNavbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:postId" element={<BlogDetailPage />} />
        <Route
          path="/blog-detail"
          element={<Navigate to={`/blog/${blogPosts[0].id}`} replace />}
        />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
    </>
  );
}
