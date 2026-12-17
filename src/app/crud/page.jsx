"use client";
import React, { useState } from "react";
import styles from "./page.module.css";

const Crud = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [id, setId] = useState("");

  const createProduct = async () => {
    const response = await fetch("https://codeitfinalproject-tau.vercel.app/api/products", {
      method: "POST",
      body: JSON.stringify({ title, description, category, price, image, id }),
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const updateProduct = async () => {
    const response = await fetch("https://codeitfinalproject-tau.vercel.app/api/products", {
      method: "PUT",
      body: JSON.stringify({ id, title, description, category, price, image }),
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const deleteProduct = async () => {
    const response = await fetch(`https://codeitfinalproject-tau.vercel.app/api/products?id=${id}`, {
      method: "DELETE"
    });

    const finalResponseFromApi = await response.json();
    console.log(finalResponseFromApi);
  };

  const submitProduct = async () => {
    await createProduct();
    setTitle("");
    setDescription("");
    setCategory("");
    setImage("");
    setPrice("");
  };

  return (
    <main className={styles.main_cont}>
      <input
        value={title}
        type="text"
        name="product title"
        id="title"
        className={styles.crud_input}
        placeholder="Enter the game title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        value={description}
        type="text"
        name="product description"
        className={styles.crud_input}
        placeholder="Enter the game description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        value={category}
        type="text"
        name="The game category"
        className={styles.crud_input}
        placeholder="category"
        onChange={(e) => setCategory(e.target.value)}
      />
      <input
        value={price}
        type="number"
        name="price"
        className={styles.crud_input}
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        value={image}
        type="text"
        name="image"
        className={styles.crud_input}
        placeholder="Game image url"
        onChange={(e) => setImage(e.target.value)}
      />
      <input
        value={id}
        type="number"
        name="id"
        className={styles.crud_input}
        placeholder="Enter the game ID to edit"
        onChange={(e) => setId(Number(e.target.value))}
      />
      <div className={styles.buttons_cont}>
        <button className={styles.btn} onClick={submitProduct}>
          Submit a new Game
        </button>
        <button className={styles.btn} onClick={updateProduct}>
          Update a Specific Game
        </button>
        <button className={styles.btn} id={styles.delete} onClick={deleteProduct}>
          Delete a Specific Game
        </button>
      </div>

    </main>
  );
};

export default Crud;
