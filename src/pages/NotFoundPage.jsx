import { Link } from '../components/common/Link.jsx';

export function NotFoundPage({ pathname }) {
  return (
    <section className="py-5">
      <div className="container">
        <div className="mercora-surface p-5 text-center mx-auto my-4 mercora-max-520">
          <p className="fw-bold mb-2 tabular-nums mercora-notfound-code">
            404
          </p>
          <h1 className="h4 fw-bold mb-2 mercora-heading-navy">
            Page Not Found
          </h1>
          <p className="text-secondary mb-4">
            {pathname
              ? `We could not find "${pathname}". It may have been moved or does not exist.`
              : 'The page you are looking for does not exist.'}
          </p>
          <div className="d-flex justify-content-center gap-2 flex-wrap">
            <Link to="/" className="btn-mercora-primary">
              Go Home
            </Link>
            <Link to="/products" className="btn-mercora-outline">
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
