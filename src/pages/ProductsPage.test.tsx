
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import ProductsPage from './ProductsPage'
import { getProducts } from '../features/products/services/product.service'
import type { Product } from '../features/products/types/product.types'

import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import notificationsReducer from '../features/notifications/notificationSlice'

vi.mock('../features/products/services/product.service', () => ({
  getProducts: vi.fn(),
}))

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Wireless Headphones',
    description: 'High-quality wireless headphones.',
    category: 'electronics',
    price: 1500,
    discountPercentage: 10,
    rating: 4.5,
    stock: 10,
    brand: 'SoundPro',
    thumbnail: 'https://example.com/headphones.jpg',
    images: [],
  },
  {
    id: 2,
    title: 'Smart Watch',
    description: 'Smart watch with fitness tracking.',
    category: 'electronics',
    price: 2500,
    discountPercentage: 5,
    rating: 4.2,
    stock: 5,
    brand: 'TechTime',
    thumbnail: 'https://example.com/watch.jpg',
    images: [],
  },
  {
    id: 3,
    title: 'Running Shoes',
    description: 'Comfortable running shoes.',
    category: 'mens-shoes',
    price: 3000,
    discountPercentage: 15,
    rating: 4.8,
    stock: 0,
    brand: 'RunFast',
    thumbnail: 'https://example.com/shoes.jpg',
    images: [],
  },
]

const renderProductsPage = (initialEntry = '/products') => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      notifications: notificationsReducer,
    },
  })

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialEntry]}>
        <ProductsPage />
      </MemoryRouter>
    </Provider>,
  )

  return store
}

describe('ProductsPage Component', () => {
  beforeEach(() => {
    vi.clearAllMocks()

    vi.mocked(getProducts).mockResolvedValue({
      products: mockProducts,
      total: mockProducts.length,
      skip: 0,
      limit: 20,
    })
  })

  it('displays the loading state while products are being fetched', () => {
    vi.mocked(getProducts).mockReturnValue(new Promise(() => {}))

    renderProductsPage()

    expect(screen.getByRole('status')).toHaveTextContent('Loading products...')
  })

  it('displays products after successful API loading', async () => {
    renderProductsPage()

    expect(
      await screen.findByRole('link', { name: 'Wireless Headphones' }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Smart Watch' }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('link', { name: 'Running Shoes' }),
    ).toBeInTheDocument()
  })

  it('displays an error message when product loading fails', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Network error'))

    renderProductsPage()

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent('Unable to load products. Please try again.')
  })

  it('successfully reloads products when Retry is clicked', async () => {
    vi.mocked(getProducts)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce({
        products: mockProducts,
        total: mockProducts.length,
        skip: 0,
        limit: 20,
      })

    renderProductsPage()

    expect(
      await screen.findByRole('alert'),
    ).toHaveTextContent('Unable to load products. Please try again.')

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }))

    expect(
      await screen.findByRole('link', { name: 'Wireless Headphones' }),
    ).toBeInTheDocument()
  })

  it('filters products using the search query', async () => {
    renderProductsPage('/products?search=watch')

    expect(
      await screen.findByRole('link', { name: 'Smart Watch' }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('link', { name: 'Wireless Headphones' }),
    ).not.toBeInTheDocument()
  })

  it('filters products by category', async () => {
    renderProductsPage()

    await screen.findByRole('link', { name: 'Wireless Headphones' })

    fireEvent.change(screen.getByLabelText('Category'), {
      target: { value: 'mens-shoes' },
    })

    expect(
      await screen.findByRole('link', { name: 'Running Shoes' }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('link', { name: 'Wireless Headphones' }),
    ).not.toBeInTheDocument()
  })

  it('adds a product to the cart', async () => {
    const store = renderProductsPage()

    await screen.findByRole('link', { name: 'Wireless Headphones' })

    fireEvent.click(
      screen.getAllByRole('button', { name: 'Add to Cart' })[0],
    )

    await waitFor(() => {
      expect(store.getState().cart.items).toHaveLength(1)
    })

    expect(store.getState().cart.items[0]).toMatchObject({
      id: 1,
      title: 'Wireless Headphones',
      price: 1500,
      quantity: 1,
    })
  })

  it('adds a product to the wishlist', async () => {
    const store = renderProductsPage()

    await screen.findByRole('link', { name: 'Wireless Headphones' })

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Add Wireless Headphones to wishlist',
      }),
    )

    await waitFor(() => {
      expect(store.getState().wishlist.items).toContain(1)
    })
  })

  it('disables Add to Cart for out-of-stock products', async () => {
    renderProductsPage()

    await screen.findByRole('link', { name: 'Running Shoes' })

    expect(
      screen.getByRole('button', { name: 'Out of Stock' }),
    ).toBeDisabled()
  })

  it('displays an empty state when no products match the search', async () => {
    renderProductsPage('/products?search=nonexistentproduct')

    expect(
      await screen.findByRole('heading', { name: 'No products found' }),
    ).toBeInTheDocument()
  })
})
export default ProductsPage