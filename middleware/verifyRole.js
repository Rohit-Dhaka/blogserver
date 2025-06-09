const verifyRole = (role) => {
  return async function (req, res, next) {
    try {            
      if (!req.user || req.user.role !== role) {
        return res.status(403).json({ msg: "Access denied: Admins only" });
      }
      
      next();
    } catch (error) {
      return res.status(500).json({ error: "Internal server error" });
    }
  };
};

module.exports = verifyRole;
