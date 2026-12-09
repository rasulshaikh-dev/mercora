
import { describe, it, expect } from 'vitest'
import { formatPrice } from './formatPrice'

describe('formatPrice', () => {
  it('formats a whole number in Indian Rupees', () => {
    expect(formatPrice(100)).toBe('₹100.00')
  })

  it('formats decimal amounts correctly', () => {
    expect(formatPrice(1234.5)).toBe('₹1,234.50')
  })

  it('uses Indian number grouping for large amounts', () => {
    expect(formatPrice(100000)).toBe('₹1,00,000.00')
  })
})
