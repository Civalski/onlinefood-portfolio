import { describe, expect, it } from 'vitest'
import { formatCurrency, menuItems, restaurant } from '../data/demo-data'

describe('portfolio demo data', () => {
  it('has only menu items with positive prices', () => {
    expect(menuItems.length).toBeGreaterThan(0)
    expect(menuItems.every((item) => item.price > 0)).toBe(true)
    expect(restaurant.deliveryFee).toBeGreaterThan(0)
  })

  it('formats BRL values for the customer experience', () => {
    expect(formatCurrency(27.9)).toBe('R$\u00a027,90')
  })
})
