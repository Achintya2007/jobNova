const express = require("express");

const router = express.Router();

const companyController = require("../controllers/company.controller");

// GET Companies
router.get("/", companyController.getCompanies);

module.exports = router;