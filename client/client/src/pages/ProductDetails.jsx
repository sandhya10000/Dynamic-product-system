import React from "react";

export default function ProductDetails({ product }) {
  return (
    <div>
      <h2>{product.name}</h2>

      {Object.entries(product.attributes).map(([Key, value]) => (
        <div key={key}>
          <b>{key}</b>:{value}
        </div>
      ))}
    </div>
  );
}
