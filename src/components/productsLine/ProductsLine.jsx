import React, { Suspense } from "react";
import styles from "./productsline.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";
import getCategories from "@/lib/utils/getCategories";
export const instant = false;
const Products_line = async ({searchParams} ) => {
  const products = await fetch(`https://codeitfinalproject-tau.vercel.app/api/products`,{cache: "no-store",}
);
  const categories = await getCategories()
  const parsedData = await products.json()
  return (
    <div className={styles.products}>
      {categories.map((filter) => (
      <div className={styles.products_line_div} key={filter}>
        <h1>{filter}</h1>
        <div className={styles.product_line}> 
          {parsedData.filter((product) => product.category === filter)
          .map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price = {product.price}
              image ={product.image}
              category = {filter}
              id={product.id}
            />
          ))}
        </div>
      </div>
      ))}
    </div>
  ) 
}

export default Products_line