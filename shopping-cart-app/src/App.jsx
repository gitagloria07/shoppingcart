import React, { useState } from "react";
import Cart from "./components/Cart";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "Rp 450.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT90a6OD-ofY7g3UxX-wk9sxJ_EIecdBcXag&s",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "Rp 650.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNvSQoYMBfYjjrxkAUORfM4F5EPCUUPncgWQ&s",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: "Rp 300.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkzm330_QXVLpQJnT6jKW3ixSYYI9Vka9t6Q&s",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    price: "Rp 250.000",
    image: "https://images-cdn.ubuy.co.id/64bd55540c28ad70fe001d6d-versiontech-wired-gaming-mouse.jpg",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: "Rp 700.000",
    image: "https://images-cdn.ubuy.co.id/65c3a16624c5494be064c913-zmx-cherry-blossom-pink-mechanical-wired.jpg",
  },
  {
    id: 6,
    name: "Laptop Stand",
    price: "Rp 180.000",
    image: "https://images-cdn.ubuy.co.id/6489c26128279f38863dd24a-laptop-stand-laptop-holder-riser.jpg",
  },
  {
    id: 7,
    name: "USB-C Hub",
    price: "Rp 220.000",
    image: "https://ugreen.co.id/wp-content/uploads/2024/10/1-39.jpg",
  },
  {
    id: 8,
    name: "Webcam HD",
    price: "Rp 400.000",
    image: "https://images-cdn.ubuy.co.id/634d15fe9c145e31411e895c-1080p-60fps-webcam-with-microphone-full.jpg",
  },
  {
    id: 9,
    name: "Portable SSD",
    price: "Rp 1.200.000",
    image: "https://images-cdn.ubuy.co.id/635712e521cc3f3cef083da4-original-external-ssd-2tb-1tb-4tb-8tb.jpg",
  },
  {
    id: 10,
    name: "Noise Cancelling Mic",
    price: "Rp 550.000",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu6xOr-p_EB6nWiwtMBsaV4v8NKLg-S682pQ&s",
  },
];

export default function App() {
  const [cart, setCart] = useState([]);

  // Tambah ke keranjang
  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  // Hapus dari keranjang
  const handleRemoveFromCart = (index) => {
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center">
      <div className="w-full max-w-[900px]">
        <header className="bg-blue-600 text-white text-center py-6 shadow-lg">
          <h1 className="text-3xl font-bold">🛒 Gitea Shop</h1>
          <p className="text-blue-100 mt-2">Belanja praktis dan modern</p>
        </header>

        {/* Bagian Keranjang */}
        <Cart cartItems={cart} onRemove={handleRemoveFromCart} />

        {/* Daftar Produk */}
        <main className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 duration-200 border border-blue-100"
            >
              <img
                src={product.image}
                alt={product.name}
                className="rounded-t-2xl w-full h-40 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-800 text-lg">{product.name}</h3>
                <p className="text-blue-600 font-bold mt-2 text-base">{product.price}</p>
                <button
                  onClick={() => handleAddToCart(product)}
                  className="mt-4 px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          ))}
        </main>

        <footer className="text-center py-4 bg-blue-600 text-white mt-8">
          <p>© 2025 Nexorra Store. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
