"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";
 

const ProductCard = ({ title, id, image, price, category}) => {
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
        className={styles.image}
        width={200}
        height={200}
        onError={() => setError(true)}
      />
      <div className={styles.info_cont}>
        <h3 className={styles.title}>{ title || "unknown"}</h3>
        <h5 className={styles.category}>{category} </h5>
        <h4 className={styles.price}>{ price || "???"}₾ </h4>
      </div>
    </div>
  );
};

export default ProductCard;
