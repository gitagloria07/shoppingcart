function ProductList({ onAddToCart }) {
  const products = [
    {
      id: 1,
      name: "Headphone Bass Pro",
      price: 350000,
      image: "https://images.unsplash.com/photo-1580894894511-c798a7a6e4b3?auto=format&fit=crop&w=400&q=60",
    },
    {
      id: 2,
      name: "Wireless Earbuds Z10",
      price: 299000,
      image: "https://images.unsplash.com/photo-1585386959984-a41552231693?auto=format&fit=crop&w=400&q=60",
    },
    {
      id: 3,
      name: "Bluetooth Headset X90",
      price: 450000,
      image: "https://images.unsplash.com/photo-1590608897129-79da98d159c7?auto=format&fit=crop&w=400&q=60",
    },
    {
      id: 4,
      name: "Gaming Headset Pro-X",
      price: 650000,
      image: "https://images.unsplash.com/photo-1606813902917-373019c8a5f1?auto=format&fit=crop&w=400&q=60",
    },
  ];

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-6 text-center">🛒 Daftar Produk</h2>

      {/* Grid layout kaya Shopee */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-xl overflow-hidden shadow hover:shadow-lg transition duration-300"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 flex flex-col items-center">
              <h3 className="font-semibold text-lg mb-2 text-center">{p.name}</h3>
              <p className="text-gray-700 mb-3">Rp {p.price.toLocaleString()}</p>
              <button
                onClick={() => onAddToCart(p)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg w-full"
              >
                Tambah ke Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
