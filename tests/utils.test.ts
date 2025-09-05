import { describe, expect, it } from 'vitest'
import { add, Calculator, multiply, PI } from '../src/utils'

describe('utils module', () => {
  describe('add function', () => {
    it('should add two positive numbers', () => {
      expect(add(2, 3)).toBe(5)
    })

    it('should handle negative numbers', () => {
      expect(add(-2, 3)).toBe(1)
      expect(add(2, -3)).toBe(-1)
    })

    it('should handle zero', () => {
      expect(add(0, 5)).toBe(5)
      expect(add(5, 0)).toBe(5)
    })
  })

  describe('multiply function', () => {
    it('should multiply two positive numbers', () => {
      expect(multiply(3, 4)).toBe(12)
    })

    it('should handle negative numbers', () => {
      expect(multiply(-2, 3)).toBe(-6)
      expect(multiply(2, -3)).toBe(-6)
      expect(multiply(-2, -3)).toBe(6)
    })

    it('should handle zero', () => {
      expect(multiply(0, 5)).toBe(0)
      expect(multiply(5, 0)).toBe(0)
    })
  })

  describe('pI constant', () => {
    it('should have the correct value', () => {
      expect(PI).toBe(3.14159)
    })
  })

  describe('calculator class', () => {
    it('should initialize with default value of 0', () => {
      const calc = new Calculator()
      expect(calc.getValue()).toBe(0)
    })

    it('should initialize with provided value', () => {
      const calc = new Calculator(10)
      expect(calc.getValue()).toBe(10)
    })

    it('should chain add operations', () => {
      const calc = new Calculator(5)
        .add(3)
        .add(2)
      expect(calc.getValue()).toBe(10)
    })

    it('should chain multiply operations', () => {
      const calc = new Calculator(2)
        .multiply(3)
        .multiply(4)
      expect(calc.getValue()).toBe(24)
    })

    it('should chain mixed operations', () => {
      const calc = new Calculator(10)
        .add(5)
        .multiply(2)
        .add(10)
      expect(calc.getValue()).toBe(40)
    })
  })
})
