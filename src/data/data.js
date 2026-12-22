export const users = [
  { id: 1, name: "Ali Valiyev", phone: "+998 90 123 45 67" },
  { id: 2, name: "Malika Karimova", phone: "+998 93 987 65 43" },
];

export const products = [
  { id: 101, title: "iPhone 15 Pro", price: 1200 },
  { id: 102, title: "AirPods Pro 2", price: 250 },
  { id: 103, title: "MacBook Air M2", price: 1100 },
];

// Bog'lovchi jadval (user_id -> users.id, product_id -> products.id)
export const orders = [
  { id: 1001, user_id: 1, product_id: 101, quantity: 1, created_at: "2026-12-18" },
  { id: 1002, user_id: 1, product_id: 102, quantity: 2, created_at: "2026-12-18" },
  { id: 1003, user_id: 2, product_id: 103, quantity: 1, created_at: "2026-12-17" },
];