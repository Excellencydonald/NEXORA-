
const jwt = require("jsonwebtoken");

function createToken(user) {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET is missing or too short.");
  }

  return jwt.sign(
    {
      id: user.id,
      username: user.username
    },
    secret,
    {
      expiresIn: "7d",
      issuer: "NEXORA"
    }
  );
}

function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET, {
    issuer: "NEXORA"
  });
}

module.exports = {
  createToken,
  verifyToken
};
