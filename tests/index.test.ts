import { describe, expect, it } from 'vitest'
import { greet } from '../src/index'

describe('greet function', () => {
  it('should greet with the provided name', () => {
    const result = greet('Alice')
    expect(result).toBe('Hello, Alice!')
  })

  it('should handle empty string', () => {
    const result = greet('')
    expect(result).toBe('Hello, !')
  })
})
