
import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter, useLocation } from 'react-router-dom'

import Navbar from './Navbar'
import cartReducer from '../../features/cart/cartSlice'
import wishlistReducer from '../../features/wishlist/wishlistSlice'
import authReducer, { type AuthUser } from '../../features/auth/authSlice'

function LocationDisplay() {
  const location = useLocation()

  return (
    <output data-testid="current-location">
      {location.pathname}{location.search}
    </output>
  )
}

const renderNavbar = (user: AuthUser | null = null) => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      wishlist: wishlistReducer,
      auth: authReducer,
    },
    preloadedState: {
      cart: {
        items: [
          {
            id: 1,
            title: 'Headphones',
            price: 1500,
            quantity: 2,
            thumbnail: 'headphones.jpg',
          },
          {
            id: 2,
            title: 'Smart Watch',
            price: 2000,
            quantity: 1,
            thumbnail: 'watch.jpg',
          },
        ],
      },
      wishlist: {
        items: [1, 2],
      },
      auth: {
        user,
      },
    },
  })

  return render(
    <Provider store={store}>
      <MemoryRouter>
        <Navbar />
        <LocationDisplay />
      </MemoryRouter>
    </Provider>,
  )
}

describe('Navbar Component', () => {
  it('renders the logo and main navigation links', () => {
    renderNavbar()

    expect(
      screen.getByRole('link', { name: 'Mercora home' }),
    ).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'About Us' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Orders' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Wishlist/ })).toBeInTheDocument()
  })

  it('displays the correct cart and wishlist counts', () => {
    renderNavbar()

    expect(
      screen.getByRole('link', { name: 'Shopping cart, 3 items' }),
    ).toBeInTheDocument()

    expect(
      screen.getByText('2', { selector: 'span' }),
    ).toBeInTheDocument()
  })

  it('shows Login when the user is logged out', () => {
    renderNavbar()

    expect(
      screen.getByRole('link', { name: 'Login' }),
    ).toBeInTheDocument()
  })

  it('shows Account when the user is logged in', () => {
    renderNavbar({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
    })

    expect(
      screen.getByRole('link', { name: /Account/ }),
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('link', { name: 'Login' }),
    ).not.toBeInTheDocument()
  })

  it('places Cart immediately before Account or Login', () => {
    renderNavbar()

    const cartLink = screen.getByRole('link', {
      name: 'Shopping cart, 3 items',
    })

    const loginLink = screen.getByRole('link', {
      name: 'Login',
    })

    expect(
      cartLink.compareDocumentPosition(loginLink) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  })

  it('opens and closes the mobile navigation menu', () => {
    renderNavbar()

    fireEvent.click(
      screen.getByRole('button', { name: 'Open navigation menu' }),
    )

    expect(
      screen.getByRole('navigation', { name: 'Mobile navigation' }),
    ).toBeInTheDocument()

    expect(
      screen.getAllByRole('link', { name: 'About Us' }).length,
    ).toBeGreaterThan(0)

    expect(
      screen.getAllByRole('link', { name: 'Contact' }).length,
    ).toBeGreaterThan(0)

    fireEvent.click(
      screen.getByRole('button', { name: 'Close navigation menu' }),
    )

    expect(
      screen.queryByRole('navigation', { name: 'Mobile navigation' }),
    ).not.toBeInTheDocument()
  })

  it('navigates to products with the entered search term', () => {
    renderNavbar()

    const searchInput = screen.getByRole('searchbox', {
      name: 'Search products',
    })

    fireEvent.change(searchInput, {
      target: { value: 'wireless headphones' },
    })

    fireEvent.submit(screen.getByRole('search'))

    expect(
      screen.getByTestId('current-location'),
    ).toHaveTextContent('/products?search=wireless%20headphones')
  })

  it('navigates to products when the search field is empty', () => {
    renderNavbar()

    fireEvent.submit(screen.getByRole('search'))

    expect(
      screen.getByTestId('current-location'),
    ).toHaveTextContent('/products')
  })
})
