const PRODUCTS_API_URL = 'https://dummyjson.com/products';

export async function fetchProducts(limit = 20, options = {}) {
  const url = `${PRODUCTS_API_URL}?limit=${encodeURIComponent(limit)}`;
  const response = await fetch(url, { signal: options.signal });

  if (!response.ok) {
    throw new Error(`Could not load products (status ${response.status}).`);
  }

  const data = await response.json();
  if (!data || !Array.isArray(data.products)) {
    throw new Error('Unexpected response format from the product catalog.');
  }

  return data.products;
}

export async function fetchProductById(id, options = {}) {
  const cleanId = encodeURIComponent(String(id).trim());
  if (!cleanId) {
    throw new Error('Invalid product ID.');
  }

  const response = await fetch(`${PRODUCTS_API_URL}/${cleanId}`, {
    signal: options.signal,
  });

  if (response.status === 404) {
    throw new Error('The requested product could not be found.');
  }
  if (!response.ok) {
    throw new Error(`Could not load product details (status ${response.status}).`);
  }

  const data = await response.json();
  if (!data || !data.id) {
    throw new Error('Product details are unavailable.');
  }

  return data;
}
