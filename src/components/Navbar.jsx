import React from "react";
import ThemeButton from "./ThemeButton";

const Navbar = () => (
  <nav className="bg-purple-800 text-white p-4 flex justify-between items-center">
    <h1 className="text-xl font-bold">🛍️ Mi Tienda</h1>
    <ThemeButton />
  </nav>
);

export default Navbar;

