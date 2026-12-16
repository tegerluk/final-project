import Image from "next/image";
import styles from "./page.module.css";
import Products_line from "@/components/productsLine/ProductsLine"


export default async function Home({searchParams}) {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Products_line searchParams={searchParams}/>
      </main>
    </div>
  )
}

