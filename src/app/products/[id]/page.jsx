import { React } from "react";
import styles from "./page.module.css";
export const instant = false;
import Image from "next/image";

const ProductPage = async ({ params }) => {
  const { id } = await params;

  const response = await fetch(`https://codeitfinalproject-tau.vercel.app/api/products/${id}`);
  const { title, description, price, image, category } = await response.json();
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
        <div className={styles.productinfo_cont}>
          <h1>{title}</h1>
          <h4 className={styles.category}>{category} </h4>
          <p className={styles.description}>{description}</p>
          <h2 className ={styles.price}>{price + "₾"}</h2>
        </div>
      </div>
    </main>
  );
};

export default ProductPage;
