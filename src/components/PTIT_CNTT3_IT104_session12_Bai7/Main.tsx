import React from 'react'
import Cart from './Cart'
export default function Main() {
  return (
     <div
      style={{
        flex: 1,
        backgroundColor: "#fee2e2",
        padding: "20px",
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "10px",
      }}
    >
      {Array.from({ length: 12 }).map((_, index) => (
        <Cart key={index} />
      ))}
    </div>
  )
}
