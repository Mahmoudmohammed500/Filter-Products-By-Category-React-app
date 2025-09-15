import React, { useEffect, useState } from "react";
import SideBar from "./SideBar";
import ProductsContainer from "./ProductsContainer";

export default function ManiLayout() {
  const [products, setproducts] = useState([]);
  const [isloading, setisloading] = useState(false);
  const [error, seterror] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    try {
      setisloading(true);
      const FetchProducts = async () => {
        let res = await fetch("https://dummyjson.com/products");
        const data = await res.json();
        const { products } = data;
        setisloading(false);
        seterror(false);
        setproducts(products);
      };
      FetchProducts();
    } catch (e) {
      setisloading(false);
      seterror(e.message);
    }
  }, []);

  return (
    <div className="MainLayout">
      <SideBar setFilteredProducts={setFilteredProducts} products={products} />
      <ProductsContainer
        products={products}
        filteredProducts={filteredProducts}
        isloading={isloading}
        error={error}
      />
    </div>
  );
}
