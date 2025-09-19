"use client";
import { useState } from "react";
import ProductList from "../Components/ProductList"
import AddProduct from "../Components/AddProduct";
import "../Style/Page.css"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <main className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <h1 className="text-2xl font-bold mb-2 sm:mb-0">Product List</h1>
        <button
          className="px-4 py-2 bg-white-600  rounded-lg shadow-lg add-btn font-bold "
          onClick={() => setIsModalOpen(true)}
        >
          Add Product
        </button>

      </div>

      <ProductList />
      
      {isModalOpen && <AddProduct onClose={() => setIsModalOpen(false)} />}
    </main>
  );
}
