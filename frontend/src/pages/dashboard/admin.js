import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 text-black">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 ">
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Total Products</h2>
          <p className="text-2xl mt-2">120</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Total Orders</h2>
          <p className="text-2xl mt-2">75</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Pending Orders</h2>
          <p className="text-2xl mt-2">10</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h2 className="text-xl font-semibold">Low Stock</h2>
          <p className="text-2xl mt-2">5</p>
        </div>
      </div>

      {/* Action Buttons */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
  <Link href="/products/newProduct">
    <button className="w-full bg-blue-600 text-white p-3 rounded shadow hover:bg-blue-700">
      + Add New Product
    </button>
  </Link>

  <Link href="/products/viewProduct">
    <button className="w-full bg-green-600 text-white p-3 rounded shadow hover:bg-green-700">
      View Products
    </button>
  </Link>

  <Link href="/orders">
    <button className="w-full bg-purple-600 text-white p-3 rounded shadow hover:bg-purple-700">
      View Orders
    </button>
  </Link>

  <Link href="/products/manage-stock">
    <button className="w-full bg-orange-600 text-white p-3 rounded shadow hover:bg-orange-700">
      Manage Stock Levels
    </button>
  </Link>
</div>


      {/* Products Table */}
      <div className="mb-6 bg-white rounded shadow p-4">
        <h2 className="text-2xl font-bold mb-3">Products</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Name</th>
              <th className="border p-2">Category</th>
              <th className="border p-2">Price</th>
              <th className="border p-2">Stock</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">Product A</td>
              <td className="border p-2">Category 1</td>
              <td className="border p-2">$50</td>
              <td className="border p-2">20</td>
            </tr>
            <tr>
              <td className="border p-2">Product B</td>
              <td className="border p-2">Category 2</td>
              <td className="border p-2">$30</td>
              <td className="border p-2">5</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-2xl font-bold mb-3">Orders</h2>
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-2">Order ID</th>
              <th className="border p-2">Customer</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border p-2">#101</td>
              <td className="border p-2">John Doe</td>
              <td className="border p-2">$80</td>
              <td className="border p-2">Pending</td>
            </tr>
            <tr>
              <td className="border p-2">#102</td>
              <td className="border p-2">Jane Smith</td>
              <td className="border p-2">$50</td>
              <td className="border p-2">Completed</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
