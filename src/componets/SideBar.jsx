import React, { useEffect, useState } from "react";

export default function SideBar({ setFilteredProducts, products }) {
  const [categories, setcategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  useEffect(() => {
    if (products) {
      const uniqueCategories = [...new Set(products.map((p) => p.category))];
      setcategories(uniqueCategories);
    }
  }, [products]);

  let category = "";
  const filterProducts = (category) => {
    const filteredProducts = products.filter((p) => p.category === category);
    console.log("filterProducts executed");
    console.log("filteredProducts array =", filteredProducts);
    setFilteredProducts(filteredProducts);
  };

  const emptyfilterProducts = () => {
    setFilteredProducts([]);
    console.log("emptyfilterProducts executed");
  };
  return (
    <aside>
      <div className="Filters">
        <button
          className={`${activeCategory == "all" ? "active" : ""}`}
          onClick={() => {
            emptyfilterProducts();
            setActiveCategory("all");
          }}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`${activeCategory == category ? "active" : ""}`}
            onClick={() => {
              filterProducts(category);
              setActiveCategory(category);
            }}
          >
            {category}
          </button>
        ))}
      </div>
    </aside>
  );
}
