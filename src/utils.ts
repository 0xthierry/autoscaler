export function add(a: number, b: number): number {
  return a + b
}

export function multiply(a: number, b: number): number {
  return a * b
}

export const PI = 3.14159

export class Calculator {
  constructor(private initialValue: number = 0) {}

  add(value: number): Calculator {
    this.initialValue += value
    return this
  }

  multiply(value: number): Calculator {
    this.initialValue *= value
    return this
  }

  getValue(): number {
    return this.initialValue
  }
}
