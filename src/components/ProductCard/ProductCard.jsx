"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
 

const ProductCard = ({ title, id, image, price, data }) => {
  const router = useRouter();
  const [isError, setError] = useState(false);
  return (
    <div
      className={styles.productCard}
      onClick={() => router.push(`/products/${id}`)}
    >
      <Image
        src={isError ? "/image-off.svg" : image}
        alt="Product Image"
        className={styles.product_image}
        width={200}
        height={200}
        onError={() => setError(true)}
      />
      <div className={styles.info_cont}>
        <h3>{title}</h3>
        <span>{data?.color}</span>
      </div>
    </div>
  );
};

export default ProductCard;
