import { users, orders } from "../data/data";

export default function UsersPage() {
  return (
    <div>
      <h2>Mijozlar</h2>
      <ul>
        {users.map((user) => {
          const userOrdersCount = orders.filter((o) => o.user_id === user.id).length;
          return (
            <li key={user.id} style={{ marginBottom: "8px" }}>
              <strong>{user.name}</strong> ({user.phone}) — Buyurtmalar: {userOrdersCount} ta
            </li>
          );
        })}
      </ul>
    </div>
  );
}