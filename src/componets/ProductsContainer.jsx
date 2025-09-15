import React from "react";
import CardComp from "./CardComp";

export default function ProductsContainer({ products, filteredProducts }) {
  const DisplayedProducts =
    filteredProducts.length > 0 ? filteredProducts : products;
  return (
    <div className="ProductsContainer">
      {DisplayedProducts.map((product) => (
        <CardComp product={product} />
      ))}
    </div>
  );
}
