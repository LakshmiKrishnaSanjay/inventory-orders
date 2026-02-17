import { useState } from "react";
import { useRouter } from "next/router";
import { saveProduct } from "@/services/productServices.js";

// List of categories (must match the enum in your model)
const categories = [
  "Electronics",
  "Clothing",
  "Food",
  "Books",
  "Furniture",
  "Health & Personal Care",
  "Sports & Fitness",
  "Toys & Baby Products",
  "Beauty & Cosmetics",
  "Stationery",
];

export default function NewProduct() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await saveProduct(formData);
      setMessage("Product saved successfully!");

      setTimeout(() => {
        router.push("/products/viewProduct");
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error saving product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 text-black">
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Add New Product
        </h1>

        <div className="bg-white p-6 rounded shadow">
          {message && (
            <p className="mb-4 text-green-600 font-semibold">{message}</p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Product Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            {/* Dropdown for category */}
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <input
              type="number"
              name="stock"
              placeholder="Stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              required
            />

            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {loading ? "Saving..." : "Save Product"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
