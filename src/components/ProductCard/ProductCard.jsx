"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProductCard = ({ title, id, image, price, data }) => {
  const router = useRouter();
  return (
    <div
      className={styles.productCard}
      onClick={() => router.push(`/products/${id}`)}
    >
      <Image
        src={image}
        alt="Product Image"
        className={styles.productImage}
        width={200}
        height={200}
      />
      <div className={styles.infoCont}>
        <h3>{title}</h3>
        <span>{data?.color}</span>
      </div>
    </div>
  );
};

export default ProductCard;
