import { useParams, Link } from "react-router-dom";
import { products, orders, users } from "../data/data";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const productOrders = orders.filter((o) => o.product_id === Number(id));

  if (!product) return <h3>Mahsulot topilmadi</h3>;

  return (
    <div>
      <h2>{product.title}</h2>
      <p>Narxi: ${product.price}</p>

      <h3>Ushbu mahsulot buyurtmalari ({productOrders.length})</h3>
      <ul>
        {productOrders.map((order) => {
          const user = users.find((u) => u.id === order.user_id);
          return (
            <li key={order.id}>
              Buyurtma #{order.id} — {user?.name} ({order.quantity} dona)
            </li>
          );
        })}
      </ul>

      <Link to="/">← Orqaga qaytish</Link>
    </div>
  );
}