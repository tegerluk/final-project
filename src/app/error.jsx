"use client";
import React from "react";
import styles from "./error.module.css"

function Error({ error, retry }) {
  return (
    <div className={styles.main}>
        <div className={styles.error_cont}>
          <h2>{error.message}</h2>
          <button onClick={() => retry()}>Try again</button>
        </div>
    </div>
  );
}

export default Error;
