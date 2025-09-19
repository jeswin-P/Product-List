"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const schema = z.object({
    title: z.string().min(3, "Title must be at least 3 characters"),
    price: z.number().positive("Price must be a positive number"),
    category: z.string().min(3, "Category must be at least 3 characters"),
});

export default function AddProductModal({ onClose }) {
    const queryClient = useQueryClient();

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema),
    });

    const mutation = useMutation({
        mutationFn: async (data) => {
            console.log("New Product:", data);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["products"]);
            onClose();
        },
    });

    const onSubmit = (data) => mutation.mutate(data);

    return (
        <div className="fixed inset-0 flex items-center justify-center  bg-opacity-30 backdrop-blur-sm z-50">
            <div className="bg-white p-6 rounded-lg  product-table w-[90%] sm:w-[400px] md:w-[500px]">
                <h2 className="text-xl font-bold mb-4">Add Product</h2>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                    <div>
                        <label className="block mb-1">Title</label>
                        <input
                            type="text"
                            {...register("title")}
                            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Price</label>
                        <input
                            type="number"
                            step="0.01"
                            {...register("price", { valueAsNumber: true })}
                            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
                    </div>


                    <div>
                        <label className="block mb-1">Category</label>
                        <input
                            type="text"
                            {...register("category")}
                            className="w-full border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category.message}</p>}
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={mutation.isLoading}
                            className="px-4 py-2 border border-black bg-black text-white  rounded hover:bg-white hover:text-black transition disabled:opacity-50
  "
                        >
                            {mutation.isLoading ? "Adding..." : "Add"}
                        </button>

                    </div>
                </form>
            </div>
        </div>
    );
}
