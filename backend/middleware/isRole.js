const isRole = (...roles) => {
  return (req, res, next) => {
    try {
      // check if user exists from isAuth middleware
      if (!req.user) {
        return res.status(401).json({
          message: "User not authenticated",
        });
      }

      // check role permission
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          message: "Access denied",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        message: "Role authorization error",
      });
    }
  };
};

module.exports = isRole;
