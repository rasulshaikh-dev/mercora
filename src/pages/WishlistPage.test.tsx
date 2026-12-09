
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'

import WishlistPage from './WishlistPage'
import cartReducer from '../features/cart/cartSlice'
import wishlistReducer from '../features/wishlist/wishlistSlice'
import authReducer from '../features/auth/authSlice'
import reviewReducer from '../features/reviews/reviewSlice'
import ordersReducer from '../features/orders/ordersSlice'
import notificationsReducer from '../features/notifications/notificationSlice'
import { getProducts } from '../features/products/services/product.service'
import type { Product } from '../features/products/types/product.types'

vi.mock('../features/products/services/product.service', () => ({
  getProducts: vi.fn(),
}))

const products: Product[] = [
  {
    id: 1,
    title: 'Wireless Headphones',
    description: 'Good headphones',
    category: 'electronics',
    price: 1500,
    discountPercentage: 10,
    rating: 4.5,
    stock: 10,
    brand: 'SoundPro',
    thumbnail: 'https://example.com/headphones.jpg',
    images: [],
  },
]

function renderPage(wishlistIds: number[] = [1]) {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      auth: authReducer,
      reviews: reviewReducer,
      orders: ordersReducer,
      notifications: notificationsReducer,
    },
    preloadedState: {
      wishlist: { items: wishlistIds },
    },
  })

  const result = render(
    <Provider store={store}>
      <MemoryRouter>
        <WishlistPage />
      </MemoryRouter>
    </Provider>,
  )

  return { ...result, store }
}

describe('WishlistPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getProducts).mockResolvedValue({
      products,
      total: 1,
      skip: 0,
      limit: 20,
    })
  })

  it('shows loading state', () => {
    vi.mocked(getProducts).mockReturnValue(new Promise(() => {}))
    renderPage()

    expect(screen.getByText('Loading your wishlist...')).toBeInTheDocument()
  })

  it('displays saved products', async () => {
    renderPage()

    expect(await screen.findByText('Wireless Headphones')).toBeInTheDocument()
    expect(screen.getByText('electronics')).toBeInTheDocument()
    expect(screen.getByText('₹1,500.00')).toBeInTheDocument()
  })

  it('shows empty wishlist when there are no saved products', async () => {
    renderPage([])

    expect(await screen.findByText('Your wishlist is empty')).toBeInTheDocument()
  })

  it('shows an error when products cannot load', async () => {
    vi.mocked(getProducts).mockRejectedValue(new Error('Network error'))
    renderPage()

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Unable to load wishlist products. Please try again.',
    )
  })

  it('adds a saved product to the cart', async () => {
    const { store } = renderPage()

    fireEvent.click(await screen.findByRole('button', {
      name: 'Add to Cart',
    }))

    expect(store.getState().cart.items).toHaveLength(1)
    expect(store.getState().cart.items[0].title).toBe('Wireless Headphones')
  })

  it('removes a product from the wishlist', async () => {
    const { store } = renderPage()

    fireEvent.click(await screen.findByRole('button', {
      name: 'Remove Wireless Headphones from wishlist',
    }))

    expect(store.getState().wishlist.items).not.toContain(1)
  })
})
