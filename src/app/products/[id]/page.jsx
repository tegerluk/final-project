import { React } from "react";
import styles from "./page.module.css";
export const instant = false;
import Image from "next/image";

const ProductPage = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`http://localhost:3000/api/products/${id}`);
  const { title, description, price, image } = await response.json();
  const isImgOk = await fetch(image);

  return (
    <main className={styles.main_cont}>
      <div className={styles.product_cont}>
        <div className={styles.img_cont}>
          <Image
            src={isImgOk.ok ? image : "/image-off.svg"}
            alt={title}
            width={600}
            height={300}
            className={styles.product_image}
            loading={"eager"}
          />
        </div>
        <div className={styles.productInfoCont}>
          <h2>{title}</h2>
          <p>{description}</p>
          <span>{price + "₾"}</span>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
