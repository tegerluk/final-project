
import React, { Suspense } from "react";
import styles from "./page.module.css";
import ProductCard from "@/components/ProductCard/ProductCard";
import Link from "next/link";
import getCategories from "@/lib/utils/getCategories";
export const instant = false;
const Products_page = async ({searchParams} ) => {
  const { category } = await searchParams;  
  const products = await fetch(`https://codeitfinalproject-tau.vercel.app/api/products?category=${category}`,{cache: "no-store",}
);
  const categories = await getCategories()
  const parsedData = await products.json();
  return (
    <div className={styles.main}>
      <div className={styles.filters}>
        {categories.map((filter) => (
          <Link className={styles.filter} key={filter} href={`https://codeitfinalproject-tau.vercel.app/api/products?category=${filter}`}>{filter} </Link>
        ))}
      </div>

      <div className={styles.products_list}>
        {parsedData?.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price = {product.price}
              image ={product.image}
              category = {product.category}
              id={product.id}
            />
        ))}
      </div>
    </div>
    )
};

export default Products_page;
