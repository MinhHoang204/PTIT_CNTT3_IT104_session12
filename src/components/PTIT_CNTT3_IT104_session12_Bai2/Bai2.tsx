import React from 'react'

export default function Bai2() {
  const add = (a: number, b: number): number => a + b;
  const subtract = (a: number, b: number): number => a - b;
  const multiply = (a: number, b: number): number => a * b;
  const divide = (a: number, b: number): number =>
    b !== 0 ? a / b : NaN; 

  const a = 10;
  const b = 10;
  return (
    <div>
      <h1 className="text-xl font-bold mb-2">Danh sách kết quả</h1>
      <p>
        {a} + {b} = {add(a, b)}
      </p>
      <p>
        {a} - {b} = {subtract(a, b)}
      </p>
      <p>
        {a} * {b} = {multiply(a, b)}
      </p>
      <p>
        {a} / {b} = {divide(a, b)}
      </p>
    </div>
  )
}
