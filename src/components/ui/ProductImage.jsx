import { useEffect, useState } from 'react';
import { PackageIcon } from './Icons.jsx';

export function ProductImage({ src, alt, className = '' }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className={`mercora-image-fallback ${className}`} role="img" aria-label={alt}>
        <PackageIcon size={28} />
        <span>{alt || 'Product image unavailable'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
