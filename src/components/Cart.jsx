import React from 'react'

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useContext(CartContext);

  console.log("Carrito actualizado:", cart);
  return (
    <div className="p-4 bg-white dark:bg-gray-800 text-black dark:text-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">🛒 Carrito de Compras</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Tu carrito está vacío.</p>
      ) : (
        <ul className="space-y-4">
          {cart.map((product) => (
            <li key={product.id} className="flex items-center justify-between border-b pb-2">
              <div>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Precio: ${product.price} | Cantidad: {product.quantity}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(product.id, product.quantity - 1)}
                  className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                >
                  -
                </button>
                <span>{product.quantity}</span>
                <button
                  onClick={() => updateQuantity(product.id, product.quantity + 1)}
                  className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded"
                >
                  +
                </button>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="px-2 py-1 bg-red-500 text-white rounded"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      
      <div className="mt-4 text-lg font-bold transition-all duration-300">
        🧾Total: <span key={totalPrice}>${totalPrice.toFixed(2)}</span>
      </div>


    </div>
  );
};

export default Cart;


