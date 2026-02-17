import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { getProductById, saveProduct } from "@/services/productServices.js";

// List of categories (same as in model)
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

export default function EditProduct() {
  const router = useRouter();
  const { id } = router.query;

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch product data by ID
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setFormData({
          name: data.name,
          category: data.category,
          price: data.price,
          stock: data.stock,
          description: data.description || "",
          _id: data._id, // keep ID for PUT request
        });
      } catch (err) {
        setMessage("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit updated product
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await saveProduct(formData);
      setMessage("Product updated successfully!");

      // Redirect back to product view after 1s
      setTimeout(() => {
        router.push(`/products/viewProduct/${id}`);
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Error updating product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 text-black">
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Edit Product</h1>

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

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Back
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                {loading ? "Updating..." : "Update Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
