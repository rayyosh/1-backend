import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "15px", marginBottom: "20px", borderBottom: "1px solid #ccc", paddingBottom: "10px" }}>
      <Link to="/">Mahsulotlar</Link>
      <Link to="/orders">Buyurtmalar</Link>
      <Link to="/users">Mijozlar</Link>
    </nav>
  );
}