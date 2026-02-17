import jwt from "jsonwebtoken";

// Sample payload
const payload = { id: "12345", role: "viewer" };

// Use your secret or fallback
const secret = "secret123";

try {
  const token = jwt.sign(payload, secret, { expiresIn: "1d" });
  console.log("JWT token generated successfully:", token);
} catch (error) {
  console.error("JWT signing error:", error.message);
}
