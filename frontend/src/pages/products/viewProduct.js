import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, deleteProduct } from "@/services/productServices.js";

// Categories (same as your enum in backend)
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

export default function ViewProducts() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [role, setRole] = useState(""); // user role from sessionStorage

  // fetch user role from sessionStorage
  useEffect(() => {
    const storedRole = sessionStorage.getItem("role");
    if (storedRole) setRole(storedRole);
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await getProducts(page, search, categoryFilter); // pass category filter
      setProducts(data.products);
      setPages(data.pages);
    } catch (err) {
      setMessage("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page, search, categoryFilter]);

  const handleDelete = async (id) => {
    if (!confirm("Delete this product?")) return;

    try {
      await deleteProduct(id);
      setMessage("Product deleted successfully");
      fetchProducts();
    } catch {
      setMessage("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

      {message && <p className="mb-3 text-green-600">{message}</p>}

      {/* Top Controls */}
      <div className="flex gap-4 mb-4 flex-wrap">
        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border p-2 rounded w-64"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {role === "admin" && (
          <Link href="/products/newProduct">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              + Add Product
            </button>
          </Link>
        )}
      </div>

      {/* Products Table */}
      <div className="bg-white rounded shadow p-4">
        {loading ? (
          <p>Loading...</p>
        ) : products.length === 0 ? (
          <p>No products found</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border p-2">Name</th>
                <th className="border p-2">Category</th>
                <th className="border p-2">Price</th>
                <th className="border p-2">Stock</th>
                {role === "admin" && <th className="border p-2">Actions</th>}
                {role !== "admin" && <th className="border p-2">View</th>}
              </tr>
            </thead>

            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="border p-2">{p.name}</td>
                  <td className="border p-2 text-center">{p.category}</td>
                  <td className="border p-2 text-center">{p.price} AED</td>
                  <td className="border p-2 text-center">{p.stock}</td>

                  <td className="border p-2 text-center space-x-2">
                    <Link href={`/products/viewProduct/${p._id}`}>
                      <button className="bg-gray-600 text-white px-2 py-1 rounded">
                        View More
                      </button>
                    </Link>

                    {role === "admin" && (
                      <>
                        <Link href={`/products/edit/${p._id}`}>
                          <button className="bg-green-600 text-white px-2 py-1 rounded">
                            Edit
                          </button>
                        </Link>

                        <button
                          onClick={() => handleDelete(p._id)}
                          className="bg-red-600 text-white px-2 py-1 rounded"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      <div className="flex gap-2 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Prev
        </button>

        <span>
          Page {page} of {pages}
        </span>

        <button
          disabled={page === pages}
          onClick={() => setPage(page + 1)}
          className="bg-gray-300 px-3 py-1 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
