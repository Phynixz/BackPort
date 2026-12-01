const Auth = require("../model/auth.Model");

const authorization = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await Auth.findById(req.user);
      if (!user || !roles.includes(user.role)) {
        return res
          .status(403)
          .json({ message: "you do not have permission to perform this action" });
      }
      return next();
    } catch (err) {
      return res.status(500).json({ message: err.message });
    }
  };
};

module.exports = authorization;
