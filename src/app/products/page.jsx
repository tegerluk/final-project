import React, { Suspense } from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";

export const instant = false;
const Products_page = async () => {
    const products = await fetch(`https://api.restful-api.dev/objects`);
    const parsedData = await products.json();
    return (
    <div className={styles.main}>
      <div className={styles.products_list}>
        {parsedData?.map((product) => (
            <ProductCard
              key={product.id}
              title={product.name}
              data = {product.data}
              id={product.id}
            />
        ))}
      </div>
    </div>
    )
};

export default Products_page;
