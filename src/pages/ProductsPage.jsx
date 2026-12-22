import { Link } from "react-router-dom";
import { products } from "../data/data";

export default function ProductsPage() {
  return (
    <div>
      <h2>Mahsulotlar katalogi</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginBottom: "8px" }}>
            <Link to={`/products/${product.id}`}>
              {product.title} — ${product.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}