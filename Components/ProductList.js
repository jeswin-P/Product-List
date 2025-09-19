"use client";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "../Style/ProductTable.css"

export default function ProductTable() {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const res = await axios.get("https://fakestoreapi.com/products");
            return res.data;
        },
    });

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[...Array(10)].map((_, i) => (
                    <div
                        key={i}
                        className="h-10 md:h-12 bg-gray-300 rounded animate-pulse w-full"
                    ></div>
                ))}
            </div>
        );
    }


    if (isError) return <p className="text-red-500">Failed to fetch products</p>;

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full product-table rounded-xl shadow-lg">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-3 text-left font-bold">Title</th>
                        <th className="border p-3 text-left font-bold">Price</th>
                        <th className="border p-3 text-left font-bold">Category</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((product) => (
                        <tr
                            key={product.id}
                            className="product-table bg-white hover:bg-gray-200 transition-colors duration-200"
                        >
                            <td className=" border p-3 text-black">{product.title}</td>
                            <td className="border p-3 text-black">${product.price}</td>
                            <td className="border p-3 text-black">{product.category}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>



    );
}
