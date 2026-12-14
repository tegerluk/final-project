
import React, { Suspense } from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;
const Products_page = async ({searchParams} ) => {
  const { category } = await searchParams;  
  const products = await fetch(`http://localhost:3000/api/products?category=${category}`,{cache: "no-store",}
);
  const parsedData = await products.json();
  return (
    <div className={styles.main}>
      <div className={styles.products_list}>
        {parsedData?.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              data = {product.data}
              image ={product.image}
              id={product.id}
            />
        ))}
      </div>
    </div>
    )
};

export default Products_page;
