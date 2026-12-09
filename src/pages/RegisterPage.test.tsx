
import { beforeEach, describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { store } from '../app/store'
import RegisterPage from './RegisterPage'
import { logout } from '../features/auth/authSlice'

function LocationDisplay() {
  const location = useLocation()
  return <div data-testid="current-location">{location.pathname}</div>
}

function renderRegisterPage() {
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/register']}>
        <Routes>
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<div>Account destination</div>} />
        </Routes>
        <LocationDisplay />
      </MemoryRouter>
    </Provider>,
  )
}

describe('RegisterPage', () => {
  beforeEach(() => {
    localStorage.clear()
    store.dispatch(logout())
  })

  it('renders the registration form', () => {
    renderRegisterPage()

    expect(
      screen.getByRole('heading', { name: /create account/i }),
    ).toBeInTheDocument()

    expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText('At least 8 characters'),
    ).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText('Enter password again'),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /create account/i }),
    ).toBeInTheDocument()
  })

  it('shows an error when the name contains fewer than 3 characters', async () => {
    renderRegisterPage()

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'AB' },
    })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('At least 8 characters'), {
      target: { value: 'password123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter password again'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /create account/i }))

    expect(
      await screen.findByText('Name must contain at least 3 characters'),
    ).toBeInTheDocument()
  })

  it('shows an error for an invalid email address', async () => {
    renderRegisterPage()

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'Test User' },
    })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'invalid-email' },
    })
    fireEvent.change(screen.getByPlaceholderText('At least 8 characters'), {
      target: { value: 'password123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter password again'), {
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
    renderRegisterPage()

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'Test User' },
    })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('At least 8 characters'), {
      target: { value: '12345' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter password again'), {
      target: { value: '12345' },
    })

    fireEvent.click(screen.getByRole('button', { name: /create account/i }))

    expect(
      await screen.findByText('Password must contain at least 8 characters'),
    ).toBeInTheDocument()
  })

  it('shows an error when passwords do not match', async () => {
    renderRegisterPage()

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'Test User' },
    })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('At least 8 characters'), {
      target: { value: 'password123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter password again'), {
      target: { value: 'different123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /create account/i }))

    expect(
      await screen.findByText('Passwords do not match'),
    ).toBeInTheDocument()
  })

  it('registers a new user and navigates to the account page', async () => {
    renderRegisterPage()

    fireEvent.change(screen.getByPlaceholderText('Enter your name'), {
      target: { value: 'Test User' },
    })
    fireEvent.change(screen.getByPlaceholderText('you@example.com'), {
      target: { value: 'test@example.com' },
    })
    fireEvent.change(screen.getByPlaceholderText('At least 8 characters'), {
      target: { value: 'password123' },
    })
    fireEvent.change(screen.getByPlaceholderText('Enter password again'), {
      target: { value: 'password123' },
    })

    fireEvent.click(screen.getByRole('button', { name: /create account/i }))

    expect(await screen.findByText('Account destination')).toBeInTheDocument()
    expect(screen.getByTestId('current-location')).toHaveTextContent('/account')

    expect(store.getState().auth.user).toEqual({
      name: 'Test User',
      email: 'test@example.com',
    })

    expect(JSON.parse(localStorage.getItem('mercora-user') || 'null')).toEqual({
      name: 'Test User',
      email: 'test@example.com',
    })
  })
})
