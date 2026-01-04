const authorize = (...allowedRoles) => {
  return (req, res) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied: insufficient permissions",
      });
    }

    return;
  };
};

module.exports = authorize;
