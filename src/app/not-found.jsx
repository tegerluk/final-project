import React from "react";
import Link from "next/link";
import styles from './not-found.module.css'

const NotFound = () => {
  return (
    <div className={styles.notFoundCont}>
      <h1>Page Not Found</h1>
      <Link className={styles.not_found_link} href={"/"}>Home</Link>
    </div>
  );
};

export default NotFound;
