import { useState } from "react";

function Product() {
  const [product, setProduct] = useState({
    name: "Laptop",
    price: 50000,
    stock: 10
  });

  return (
    <div className="p-4">
      <p>{product.name}</p>
      <p>Stock: {product.stock}</p>

      <button
        className="bg-green-500 text-white px-3 py-1"
        onClick={() => setProduct({ ...product, stock: product.stock + 1 })}
      >
        Add Stock
      </button>
    </div>
  );
}
export default Product