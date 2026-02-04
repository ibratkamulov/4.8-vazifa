const jwt = require("jsonwebtoken");

module.exports = function checkSuperAdmin(req, res, next) {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({ msg: "Token not found" });
    }

    const bearer = token.split(" ")[0];
    const access_token = token.split(" ")[1];

    if (!bearer || bearer !== "Bearer") {
      return res.status(401).json({ msg: "Bearer not found" });
    }

    if (!access_token) {
      return res.status(401).json({ msg: "Access token not found" });
    }

    const decoded = jwt.verify(access_token, process.env.SEKRET_KEY);

    req.user = decoded;

    if (req.user.role !== "superadmin") {
      return res.status(403).json({ msg: "You are not superadmin" });
    }

    next();
  } catch (error) {
    return res.status(403).json({ msg: error.message });
  }
};
