import { Link } from 'react-router-dom';
import './PageShared.css';
import './WorkDetailPage.css';

export default function NotFoundPage() {
  return (
    <div className="page">
      <section className="page-hero">
        <div className="page-hero-bg" aria-hidden="true" />
        <div className="page-hero-inner">
          <p className="page-hero-label">404</p>
          <h1 className="page-hero-title">Page not found</h1>
          <p className="page-hero-desc">That link doesn’t match a page on ONX Studio.</p>
          <div className="work-detail-hero-actions">
            <Link to="/" className="btn btn-secondary">Home</Link>
            <Link to="/work" className="btn btn-primary">View work</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
