export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="row g-4" aria-label="Loading products" role="status">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="col-12 col-sm-6 col-lg-3">
          <div className="mercora-product-card">
            <div className="mercora-skeleton mercora-skeleton-media-card" />
            <div className="p-3 d-flex flex-column gap-2">
              <div className="mercora-skeleton mercora-skeleton-line-xs" />
              <div className="mercora-skeleton mercora-skeleton-line-md" />
              <div className="mercora-skeleton mercora-skeleton-line-sm" />
              <div className="mercora-skeleton mercora-skeleton-btn mt-2" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ProductDetailsSkeleton() {
  return (
    <div className="row g-4 g-lg-5" aria-label="Loading product details" role="status">
      <div className="col-12 col-lg-6">
        <div className="mercora-skeleton mercora-skeleton-media-detail" />
      </div>
      <div className="col-12 col-lg-6 d-flex flex-column gap-3">
        <div className="mercora-skeleton mercora-skeleton-line-sm-narrow" />
        <div className="mercora-skeleton mercora-skeleton-line-xl" />
        <div className="mercora-skeleton mercora-skeleton-line-lg" />
        <div className="mercora-skeleton mercora-skeleton-block" />
        <div className="mercora-skeleton mercora-skeleton-btn-wide mt-3" />
      </div>
    </div>
  );
}
