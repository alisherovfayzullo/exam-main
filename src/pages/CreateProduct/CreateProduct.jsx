import React, { useState } from "react";
import { useStore } from "../Store/store";

function CreateProduct() {
  const add = useStore((state) => state.add);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    add({ id: Date.now(), title, description, price });
    setTitle("");
    setDescription("");
    setPrice("");
  };

  return (
    <div className="create-product-page">
      <form className="add-product-form" onSubmit={handleSubmit}>
        <h2>Mahsulot qo'shish</h2>

        <input
          type="text"
          placeholder="Titleni yozin"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Descriptionni yozin "
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Priceni yozin (faqat son qabul qilamiz )"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <button type="submit">Qo'shish</button>
      </form>
    </div>
  );
}

export default CreateProduct;
