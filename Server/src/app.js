const path = require("path");
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

const connect = require("./db/db");
const userRouter = require("./routes/user.router");
const categoryRoute = require("./routes/category.router");
const companyRoute = require("./routes/company.router");
const jobRoutes = require("./routes/jobRoutes");
const contactRoute = require("./routes/contact.router");

const app = express();

// Database Connection
connect();

// Middlewares
app.use(cors());
app.use(morgan("dev"));
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true, limit: "5mb" }));

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 JobNova Backend Running...");
});

// API Routes
app.use("/v1/api/users", userRouter);
app.use("/v1/api/categories", categoryRoute);
app.use("/v1/api/companies", companyRoute);
app.use("/v1/api/jobs", jobRoutes);
app.use("/v1/api/contact", contactRoute);

module.exports = app;
