
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import AboutPage from './AboutPage'

function renderPage() {
  return render(
    <MemoryRouter>
      <AboutPage />
    </MemoryRouter>,
  )
}

describe('AboutPage', () => {
  it('renders the About Us heading', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: 'About Us' })).toBeInTheDocument()
  })

  it('displays the Our Story section', () => {
    renderPage()
    expect(screen.getByText('Our Story')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Making Online Shopping Simpler' }),
    ).toBeInTheDocument()
  })

  it('displays mission and vision sections', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: 'Our Mission' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Our Vision' })).toBeInTheDocument()
  })

  it('displays the shopping experience features', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: 'Easy Shopping' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Personal Wishlist' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Convenient Experience' }),
    ).toBeInTheDocument()
  })

  it('provides links to the products page', () => {
    renderPage()
    const links = screen.getAllByRole('link', {
      name: /Explore Products|Start Shopping/i,
    })
    expect(links).toHaveLength(2)
    links.forEach((link) => {
      expect(link).toHaveAttribute('href', '/products')
    })
  })
})
