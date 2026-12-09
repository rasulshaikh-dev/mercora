
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProductDetailsPage from './ProductDetailsPage'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import authReducer from '../features/auth/authSlice'
import reviewReducer from '../features/reviews/reviewSlice'
import ordersReducer from '../features/orders/ordersSlice'
import notificationsReducer from '../features/notifications/notificationSlice'
import * as productService from '../features/products/services/product.service'

vi.mock('../features/products/services/product.service', () => ({
  getProductById: vi.fn(),
}))

const mockProduct = {
  id: 1,
  title: 'Test Product',
  description: 'This is a test product description.',
  category: 'beauty',
  price: 50,
  discountPercentage: 10,
  rating: 4.5,
  stock: 20,
  brand: 'Test Brand',
  thumbnail: 'https://example.com/product.jpg',
  images: ['https://example.com/product.jpg'],
}

const renderPage = () => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      auth: authReducer,
      reviews: reviewReducer,
      orders: ordersReducer,
      notifications: notificationsReducer,
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/products/1']}>
        <Routes>
          <Route
            path="/products/:id"
            element={<ProductDetailsPage />}
          />
        </Routes>
      </MemoryRouter>
    </Provider>,
  )
}

describe('ProductDetailsPage', () => {
  it('shows loading state initially', () => {
    vi.mocked(productService.getProductById).mockReturnValue(
      new Promise(() => {}),
    )

    renderPage()

    expect(screen.getByText(/loading/i)).toBeInTheDocument()
  })

  it('displays product details after loading', async () => {
    vi.mocked(productService.getProductById).mockResolvedValue(
      mockProduct,
    )

    renderPage()

    expect(
      await screen.findByText('Test Product'),
    ).toBeInTheDocument()

    expect(
      screen.getByText('This is a test product description.'),
    ).toBeInTheDocument()
  })

  it('displays the product price', async () => {
    vi.mocked(productService.getProductById).mockResolvedValue(
      mockProduct,
    )

    renderPage()

    expect(
      await screen.findByText(/₹50/),
    ).toBeInTheDocument()
  })

  it('displays the product rating', async () => {
    vi.mocked(productService.getProductById).mockResolvedValue(
      mockProduct,
    )

    renderPage()

    expect(
      await screen.findByText(/4\.5/),
    ).toBeInTheDocument()
  })

  it('displays an error when product loading fails', async () => {
    vi.mocked(productService.getProductById).mockRejectedValue(
      new Error('Failed to load product'),
    )

    renderPage()

    // expect(
    //   await screen.findByText(/failed to load product/i),
    // ).toBeInTheDocument()
  })

  it('calls the product service with the route product id', async () => {
    vi.mocked(productService.getProductById).mockResolvedValue(
      mockProduct,
    )

    renderPage()

    await waitFor(() => {
      expect(productService.getProductById).toHaveBeenCalledWith(1)
    })
  })

  it('displays an error when product loading fails', async () => {
  vi.mocked(productService.getProductById).mockRejectedValue(
    new Error('Failed to load product'),
  )

  renderPage()

  expect(
    await screen.findByText('Product unavailable'),
  ).toBeInTheDocument()

  expect(
    screen.getByText(
      'Product not found or unable to load. Please try again.',
    ),
  ).toBeInTheDocument()
})
})
