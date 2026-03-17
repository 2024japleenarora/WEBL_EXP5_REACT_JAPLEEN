import { useEffect, useState } from "react";
import Product from "./item";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h1>🛍️ Product Store</h1>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {products.map((item) => (
          <Product
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;