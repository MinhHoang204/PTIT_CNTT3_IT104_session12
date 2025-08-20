import React from "react";

interface ColorBoxProps {
  color: string;
  label?: string; 
}

function ColorBox({ color, label = "Box" }: ColorBoxProps) {
  return (
    <div style={{ textAlign: "center", margin: 20 }}>
      <div
        style={{
          width: 200,
          height: 200,
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: 700,
          margin: "0 auto",
          borderRadius: 4,
        }}
      >
        {label}
      </div>
      <p style={{ marginTop: 10 }}>{color}</p>
    </div>
  );
}

export default function Bai4() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <ColorBox color="red" />
      <ColorBox color="blue" />
      <ColorBox color="green" />
    </div>
  );
}