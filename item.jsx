import { useState } from "react";

function Product({ title, price, image, description }) {
  const [show, setShow] = useState(false);

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      margin: "10px",
      width: "250px",
      borderRadius: "10px"
    }}>
      <img src={image} alt={title} style={{ width: "100px", height: "100px" }} />

      <h4>{title}</h4>
      <p>💰 ${price}</p>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Details" : "Show Details"}
      </button>

      {show && <p>{description}</p>}
    </div>
  );
}

export default Product;