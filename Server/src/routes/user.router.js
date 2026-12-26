const express = require("express");
const userControllers = require("../controllers/user.controller");
const protectedRoute = require("../middleware/protectrd.middleware");

const router = express.Router();

router.post("/register", userControllers.registerController);
router.post("/login", userControllers.loginController);

router.get("/profile", protectedRoute, userControllers.profileController);
router.put("/profile", protectedRoute, userControllers.updateProfileController);
router.put("/change-password", protectedRoute, userControllers.changePasswordController);

router.get("/saved-jobs", protectedRoute, userControllers.getSavedJobsController);
router.post("/saved-jobs/:jobId", protectedRoute, userControllers.toggleSavedJobController);

module.exports = router;
