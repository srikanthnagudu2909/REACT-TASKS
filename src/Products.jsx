import { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      <h2>Product List</h2>

      {products.map((product) => (
        <div key={product.id}>
          <img src={product.image} alt={product.title} width="100" />

          <h4>{product.title}</h4>

          <p>Price: {product.price}</p>

          <p>{product.description}</p>

          <hr />
        </div>
      ))}
    </div>
  );
}

export default Products;