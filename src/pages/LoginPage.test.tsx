
import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { store } from '../app/store'
import LoginPage from './LoginPage'
import { logout, saveUser } from '../features/auth/authSlice'

function LocationDisplay() {
  const location = useLocation()
  return <div data-testid="current-location">{location.pathname}</div>
}

function renderLoginPage() {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/account" element={<div>Account destination</div>} />
        </Routes>
        <LocationDisplay />
      </MemoryRouter>
    </Provider>,
  )
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear()
    store.dispatch(logout())
  })

  it('renders the login form', () => {
    renderLoginPage()

    expect(
      screen.getByRole('heading', { name: /welcome back/i }),
    ).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText('Enter your password'),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('shows an error for an invalid email address', async () => {
    renderLoginPage()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'invalid-email' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    })

    const form = screen.getByPlaceholderText('you@example.com').closest('form')
    expect(form).not.toBeNull()
    fireEvent.submit(form!)

    expect(
      await screen.findByText('Enter a valid email address'),
    ).toBeInTheDocument()
  })

  it('shows an error when the password is shorter than 8 characters', async () => {
    renderLoginPage()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: '12345' },
    })

    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(
      await screen.findByText('Password must contain at least 8 characters'),
    ).toBeInTheDocument()
  })

  it('shows an error when no demo account exists for the email', async () => {
    renderLoginPage()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'unknown@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(
      await screen.findByText(
        'No demo account found with this email. Please register first.',
      ),
    ).toBeInTheDocument()
  })

  it('logs in an existing demo user and navigates to the account page', async () => {
    saveUser({
      name: 'Test User',
      email: 'test@example.com',
    })

    renderLoginPage()

    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter your password'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(await screen.findByText('Account destination')).toBeInTheDocument()

    await waitFor(() => {
      expect(screen.getByTestId('current-location')).toHaveTextContent('/account')
    })

    expect(store.getState().auth.user).toEqual({
      name: 'Test User',
      email: 'test@example.com',
    })
  })
})
