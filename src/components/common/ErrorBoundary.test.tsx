
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { useState } from 'react'
import ErrorBoundary from './ErrorBoundary'

function ProblemComponent({ shouldThrow = false }: { shouldThrow?: boolean }) {
  if (shouldThrow) {
    throw new Error('Test rendering error')
  }

  return <p>Component rendered successfully</p>
}

describe('ErrorBoundary', () => {
  it('renders children normally', () => {
    render(
      <ErrorBoundary>
        <ProblemComponent />
      </ErrorBoundary>,
    )

    expect(
      screen.getByText('Component rendered successfully'),
    ).toBeInTheDocument()
  })

  it('displays fallback UI when a child component throws', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <ProblemComponent shouldThrow />
      </ErrorBoundary>,
    )

    expect(screen.getByText('Something went wrong!')).toBeInTheDocument()

    expect(
      screen.getByText('An unexpected error occurred. Please try again.'),
    ).toBeInTheDocument()

    consoleSpy.mockRestore()
  })

  it('displays the retry button after an error', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary>
        <ProblemComponent shouldThrow />
      </ErrorBoundary>,
    )

    expect(
      screen.getByRole('button', { name: 'Try Again' }),
    ).toBeInTheDocument()

    consoleSpy.mockRestore()
  })

  it('recovers when the retry button is clicked', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

    function TestApp() {
      const [shouldThrow, setShouldThrow] = useState(true)

      return (
        <>
          <button onClick={() => setShouldThrow(false)}>
            Fix component
          </button>

          <ErrorBoundary>
            <ProblemComponent shouldThrow={shouldThrow} />
          </ErrorBoundary>
        </>
      )
    }

    render(<TestApp />)

    expect(screen.getByText('Something went wrong!')).toBeInTheDocument()

    // Fix the child component's error condition.
    fireEvent.click(screen.getByRole('button', { name: 'Fix component' }))

    // Reset the Error Boundary.
    fireEvent.click(screen.getByRole('button', { name: 'Try Again' }))

    expect(
      screen.getByText('Component rendered successfully'),
    ).toBeInTheDocument()

    consoleSpy.mockRestore()
  })
})
