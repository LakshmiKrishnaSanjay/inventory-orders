import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

const auth = (allowedRoles = []) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({ message: "User not authenticated" });
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

      const user = await User.findById(decoded.id).select("-password");
      if (!user) return res.status(401).json({ message: "User not found" });
      if (user.blocked) return res.status(403).json({ message: "User blocked" });

      // Attach user info to request
      req.user = {
        id: user._id,
        email: user.email,
        role: user.role,
      };

      // Check role if roles are provided
      if (allowedRoles.length && !allowedRoles.includes(user.role)) {
        return res.status(403).json({ message: "Access denied: insufficient permissions" });
      }

      next();
    } catch (error) {
      console.error("Auth Error:", error.message);
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
};

export default auth;
