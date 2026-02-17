import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getProductById } from "@/services/productServices.js";

export default function ViewProduct() {
  const router = useRouter();
  const { id } = router.query;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [role, setRole] = useState(""); // fetch role from sessionStorage

  // fetch role from sessionStorage
  useEffect(() => {
    const storedRole = sessionStorage.getItem("role");
    if (storedRole) setRole(storedRole);
  }, []);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return null;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 text-black">
      <div className="w-full max-w-lg bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">Product Details</h1>

        <div className="space-y-4">
          {/* Name */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Name</label>
            <span className="border p-2 rounded bg-gray-50">{product.name}</span>
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Category</label>
            <span className="border p-2 rounded bg-gray-50">{product.category}</span>
          </div>

          {/* Price */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Price</label>
            <span className="border p-2 rounded bg-gray-50">{product.price} AED</span>
          </div>

          {/* Stock */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Stock</label>
            <span className="border p-2 rounded bg-gray-50">{product.stock}</span>
          </div>

          {/* Description */}
          <div className="flex flex-col">
            <label className="font-semibold mb-1">Description</label>
            <span className="border p-2 rounded bg-gray-50">
              {product.description || "No description"}
            </span>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => router.back()}
              className="flex-1 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
            >
              Back
            </button>

            {role === "admin" && (
              <button
                onClick={() => router.push(`/products/edit/${product._id}`)}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
