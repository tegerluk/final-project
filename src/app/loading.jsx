import React from "react";
import styles from "./loading.module.css"

const Loading = () => {
  return (
    <div className={styles.loading}>
      <h1>Loading...</h1>
      <div className={styles.loading_icon} />
    </div>
  );
};

export default Loading;

