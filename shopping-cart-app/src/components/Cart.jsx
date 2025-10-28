import React from "react";

export default function Cart({ cartItems, onRemove }) {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mx-6 my-6 border border-blue-100">
      <h2 className="text-xl font-bold text-blue-600 mb-3">🛍 Keranjang Belanja</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500">Keranjang masih kosong.</p>
      ) : (
        <ul className="list-none space-y-2">
          {cartItems.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center border-b border-gray-200 pb-2"
            >
              <div>
                <span className="font-medium text-gray-700">{item.name}</span>{" "}
                <span className="text-blue-600 font-semibold">{item.price}</span>
              </div>
              <button
                onClick={() => onRemove(index)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm"
              >
                ❌ Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}