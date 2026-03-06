const jwt = require("jsonwebtoken")

module.exports = (id) => {
  return jwt.sign({ id }, "SECRETKEY", { expiresIn: "7d" })
}