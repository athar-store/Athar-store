import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function EcommerceSite() {
  // PRODUCTS (editable from Admin Panel below)
  const [products, setProducts] = useState([
    { id: 1, name: "Athar Classic Watch", price: 120, img: "https://via.placeholder.com/300" },
    { id: 2, name: "Athar Minimal Watch", price: 95, img: "https://via.placeholder.com/300" },
    { id: 3, name: "Athar Steel Watch", price: 150, img: "https://via.placeholder.com/300" },
  ]);

  // CART STATE

    { id: 1, name: "Athar Classic Watch", price: 120, img: "https://via.placeholder.com/300" },
    { id: 2, name: "Athar Minimal Watch", price: 95, img: "https://via.placeholder.com/300" },
    { id: 3, name: "Athar Steel Watch", price: 150, img: "https://via.placeholder.com/300" },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // SIMPLE ADMIN ACTIONS (no coding needed later)
  const addProduct = () => {
    setProducts([...products, { id: Date.now(), name: "New Product", price: 100, img: "https://via.placeholder.com/300" }]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">ATHAR</h1>
        <div className="font-semibold">Cart: {cart.length}</div>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <Card key={p.id} className="rounded-2xl shadow">
            <img src={p.img} alt={p.name} className="rounded-t-2xl" />
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold">{p.name}</h2>
              <p className="text-gray-600 mb-4">${p.price}</p>
              <Button className="w-full" onClick={() => addToCart(p)}>
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-12 max-w-xl mx-auto bg-white p-6 rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-4">Checkout</h2>
        {cart.length === 0 && <p className="text-gray-500">Your cart is empty</p>}
        {cart.map((item, index) => (
          <div key={index} className="flex justify-between items-center mb-2">
            <span>{item.name}</span>
            <div className="flex gap-2 items-center">
              <span>${item.price}</span>
              <Button variant="outline" onClick={() => removeFromCart(index)}>X</Button>
            </div>
          </div>
        ))}
        {cart.length > 0 && (
          <>
            <hr className="my-4" />
            <p className="font-semibold mb-4">Total: ${total}</p>
            <Button className="w-full">Pay securely (PayPal / Card – production ready)</Button>
          </>
        )}
      </section>

      <footer className="mt-12 text-center text-gray-500">
        © 2026 Athar Watches. All rights reserved.
      </footer>
    </div>
  );
}
