import axios from "axios";

axios.defaults.baseURL = "http://localhost:5000/api";

// Helper to get token safely
const getToken = () => {
  if (typeof window !== "undefined") {
    return sessionStorage.getItem("token") || "";
  }
  return "";
};

// Get all products with pagination + search
export const getProducts = async (page = 1, search = "", category = "") => {
  const token = getToken();

  // Build query params dynamically
  const params = new URLSearchParams({
    page,
    limit: 5,
    search,
  });

  // Add category only if it's not empty
  if (category) params.append("category", category);

  const res = await axios.get(`/products?${params.toString()}`, {
    headers: { Authorization: "Bearer " + token },
  });

  return res.data;
};


// Add or update product
export const saveProduct = async (product) => {
  const token = getToken();

  if (product._id) {
    const res = await axios.put(
      `/products/${product._id}`,
      product,
      {
        headers: { Authorization: "Bearer " + token },
      }
    );
    return res.data;
  } else {
    const res = await axios.post(
      `/products`,
      product,
      {
        headers: { Authorization: "Bearer " + token },
      }
    );
    return res.data;
  }
};

// Delete product
export const deleteProduct = async (id) => {
  const token = getToken();

  await axios.delete(`/products/${id}`, {
    headers: { Authorization: "Bearer " + token },
  });
};

// Get single product by ID
export const getProductById = async (id) => {
  const token = getToken();
  const res = await axios.get(`/products/${id}`, {
    headers: { Authorization: "Bearer " + token },
  });
  return res.data;
};
