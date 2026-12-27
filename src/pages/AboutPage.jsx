import { Link } from '../components/common/Link.jsx';

export function AboutPage() {
  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">About Mercora</h1>
          <p className="mercora-page-subtitle">
            Discover More. Shop Smarter. Built around clarity, speed, and dependable browsing.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5 mb-5">
            <div className="col-12 col-lg-7">
              <h2 className="h3 fw-bold mb-3 mercora-heading-navy">
                A calmer way to shop online
              </h2>
              <p className="text-secondary mb-3 mercora-lh-prose">
                Mercora was designed to make everyday online shopping straightforward.
                Instead of crowded banners and noisy popups, our storefront keeps the
                focus on the products themselves—clear pricing, honest descriptions,
                straightforward filtering, and customer reviews you can read at a glance.
              </p>
              <p className="text-secondary mb-4 mercora-lh-prose">
                Whether you are comparing brands, saving favourites to your wishlist, or
                checking out with cash on delivery, every step is built to feel fast,
                predictable, and easy to use across desktop, tablet, and mobile screens.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/products" className="btn-mercora-primary">
                  Explore Products
                </Link>
                <Link to="/contact" className="btn-mercora-outline">
                  Contact Support
                </Link>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="mercora-surface p-4">
                <h2 className="h5 fw-bold mb-3">What defines the experience</h2>
                <div className="pb-3 mb-3 border-bottom">
                  <strong className="d-block mb-1">Focused discovery</strong>
                  <p className="small text-secondary mb-0">
                    Search across title, brand, and category, narrow by price range, and
                    sort the catalog in seconds.
                  </p>
                </div>
                <div className="pb-3 mb-3 border-bottom">
                  <strong className="d-block mb-1">Persistent convenience</strong>
                  <p className="small text-secondary mb-0">
                    Your cart, wishlist, reviews, and order history stay saved right in
                    your browser whenever you return.
                  </p>
                </div>
                <div>
                  <strong className="d-block mb-1">Accessible by design</strong>
                  <p className="small text-secondary mb-0">
                    Clean contrast, readable typography, keyboard-friendly navigation, and
                    responsive layouts for every screen size.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
