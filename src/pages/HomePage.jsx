import { Link } from '../components/common/Link.jsx';
import { ArrowRightIcon } from '../components/ui/Icons.jsx';

export function HomePage() {
  return (
    <section className="mercora-hero" aria-label="Welcome to Mercora">
      <div className="mercora-hero-inner">
        <span className="mercora-hero-kicker">WELCOME TO MERCORA</span>
        <h1 className="mercora-hero-title">
          Discover More.
          <span className="mercora-hero-title-accent">Shop Smarter.</span>
        </h1>
        <p className="mercora-hero-desc">
          Explore products you&apos;ll love, discover new favourites, and enjoy a
          smarter shopping experience.
        </p>
        <Link to="/products" className="btn-mercora-primary btn-mercora-hero">
          <span>Explore Products</span>
          <ArrowRightIcon size={18} />
        </Link>
      </div>
    </section>
  );
}
