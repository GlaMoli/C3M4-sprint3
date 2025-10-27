import React from 'react'

import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const products = [
  {
    id: 1,
    name: "Auriculares",
    price: 20000,
    image: "./public/auriculares.jpg"
  },
  {
    id: 2,
    name: "Celular",
    price: 500000,
    image: "./public/celular.jpg"
  },
  {
    id: 3,
    name: "Mouse",
    price: 50000,
    image: "./public/mouse.jpg"
  },
  {
    id: 4,
    name: "Notebook",
    price: 800000,
    image: "./public/notebook.jfif",
  },
  {
    id: 5,
    name: "OLL IN ONE",
    price:850129.99,
    image: "./public/oll in one.jpg",
  },
  {
    id: 6,
    name: "Smartphone",
    price: 950000,
    image: "./public/Smartphone.jpg"
  },
  {
    id: 7,
    name: "Tablet",
    price: 500000,
    image: "./public/tablet.jfif",
  },
  {
    id: 8,
    name: "Teclado",
    price:80000,
    image: "./public/Teclado.jpg",
  },
  {
    id: 9,
    name: "Auricular Inalambrico",
    price:80000,
    image: "./public/auricularInalambrico.jfif",
  },
];

const ProductList = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4">
      {products.map((product) => (
        <div key={product.id} className="bg-white dark:bg-gray-800 rounded shadow p-4 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-40 object-cover mb-4 rounded transition-transform duration-300 hover:scale-105"
          />
          <h3 className="text-lg font-semibold text-black dark:text-white">{product.name}</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-2">${product.price}</p>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Agregar al carrito
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
