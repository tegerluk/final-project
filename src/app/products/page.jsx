import React, { Suspense } from "react";
import styles from "./page.module.css";
// import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;
const Products_page = async () => {
    const products = await fetch(`https://api.restful-api.dev/objects`);
    const parsedData = await products.json();
    return (
    <div>
      <ul>
        {parsedData.map((product) => (
          <li key={product.id}>
            {product.name}
          </li>
        ))}
      </ul>
    </div>
    )
};

export default Products_page;
