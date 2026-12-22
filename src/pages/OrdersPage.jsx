import { Link } from "react-router-dom";
import { orders, users, products } from "../data/data";

export default function OrdersPage() {
  return (
    <div>
      <h2>Barcha buyurtmalar</h2>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%", maxWidth: "650px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Mijoz (users)</th>
            <th>Mahsulot (products)</th>
            <th>Soni</th>
            <th>Sana</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const user = users.find((u) => u.id === order.user_id);
            const product = products.find((p) => p.id === order.product_id);

            return (
              <tr key={order.id}>
                <td>#{order.id}</td>
                <td>{user ? user.name : "Noma'lum"}</td>
                <td>
                  {product ? (
                    <Link to={`/products/${product.id}`}>{product.title}</Link>
                  ) : (
                    "O'chirilgan"
                  )}
                </td>
                <td>{order.quantity}</td>
                <td>{order.created_at}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}