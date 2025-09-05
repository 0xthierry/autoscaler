import process from 'node:process'
import { add, Calculator, multiply, PI } from './utils'

export function greet(name: string): string {
  return `Hello, ${name}!`
}

export function demo(): void {
  const sum = add(5, 3)
  const product = multiply(4, 7)

  const calc = new Calculator(10)
    .add(5)
    .multiply(2)

  console.warn(`Sum: ${sum}`)
  console.warn(`Product: ${product}`)
  console.warn(`PI: ${PI}`)
  console.warn(`Calculator result: ${calc.getValue()}`)
}

export function main(): void {
  console.warn(greet('World'))
  console.warn('--- Utils Demo ---')
  demo()
}

if (import.meta.url === new URL(process.argv[1]!, 'file://').href) {
  main()
}
