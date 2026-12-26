const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../../.env") });

const config = {
  secret_key: process.env.secret_key || process.env.JWT_SECRET || "jobnova_secret_key",
};

module.exports = Object.freeze(config);
