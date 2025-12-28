import React, { useState } from "react";

function ProductRequestForm({ addRequest }) {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description) return;
    addRequest({ description, image });
    setDescription("");
    setImage(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Upload Product Image:
        <input type="file" accept="image/*" onChange={handleImageChange} />
      </label>

      <label>
        Product Description:
        <textarea
          placeholder="Describe the product you want..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <button type="submit" className="btn-primary">
        Submit Request
      </button>
    </form>
  );
}

export default ProductRequestForm;


