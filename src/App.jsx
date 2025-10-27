import React from 'react';
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartProvider } from "./context/CartContext";
import { ThemeProvider } from "./context/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <CartProvider>
        <div className="min-h-screen bg-green-200 dark:bg-gray-900 text-black dark:text-white flex flex-col">
          <Navbar />

          <main className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
            <ProductList />
            <Cart />
          </main>

          <Footer />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
};

export default App;



