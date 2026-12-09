
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import HomePage from './HomePage'

describe('HomePage', () => {
  it('displays the welcome message', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(screen.getByText('Welcome to Mercora')).toBeInTheDocument()
  })

  it('displays the main heading', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', {
      name: /discover more.*shop smarter/i,
    })).toBeInTheDocument()
  })

  it('displays the shopping introduction', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(
      screen.getByText(/explore products you'll love/i),
    ).toBeInTheDocument()
  })

  it('links to the products page', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )

    expect(screen.getByRole('link', {
      name: 'Explore Products',
    })).toHaveAttribute('href', '/products')
  })
})
