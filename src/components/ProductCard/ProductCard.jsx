"use client";
import React, { useState } from "react";
import styles from "./ProductCard.module.css";

const ProductCard = ({ title, id, image_link, price, data }) => {
  return (
    <div
      className={styles.productCard}
    >
      <div className={styles.infoCont}>
        <h3>{title}</h3>
        <span>{data?.color}</span>
      </div>
    </div>
  );
};

export default ProductCard;
