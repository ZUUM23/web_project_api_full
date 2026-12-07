const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Autorización requerida" });
    }

    const token = authorization.replace("Bearer ", "").trim();
    if (!token) {
      return res.status(401).json({ message: "Autorización requerida" });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      return res
        .status(500)
        .json({ message: "Falta configurar JWT_SECRET en el servidor" });
    }

    const payload = jwt.verify(token, secret);
    req.user = payload;

    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
};

module.exports = auth;
