const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../config/config");

const sanitizeUser = (user) => {
  const userObj = user.toObject();
  delete userObj.password;
  return userObj;
};

const registerController = async (req, res) => {
  try {
    const { username, email, password, role, companyName } = req.body;

    if (!username) {
      return res.status(400).json({ message: "naam to btana padega" });
    }
    if (!email) {
      return res.status(400).json({ message: "email is required" });
    }
    if (!password) {
      return res.status(400).json({ message: "password is required" });
    }

    let existingUser = await userModel.findOne({ email: email.toLowerCase().trim() });
    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    const hashedPass = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      username: username.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPass,
      role: role === "recruiter" ? "recruiter" : "jobseeker",
      companyName: companyName || "",
    });

    const token = jwt.sign(
      { id: user._id, email: user.email },
      config.secret_key,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "user register successfully",
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({ message: "email is required" });
    }
    if (!password) {
      return res.status(400).json({ message: "password is required" });
    }

    const user = await userModel.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ message: "invalid credential" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "invalid credential" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      config.secret_key,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "login successfully",
      user: sanitizeUser(user),
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const profileController = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "user profile fetched", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const updateProfileController = async (req, res) => {
  try {
    const allowedFields = [
      "username",
      "headline",
      "phone",
      "location",
      "about",
      "avatar",
      "coverBanner",
      "companyName",
      "role",
      "skills",
      "education",
      "experience",
      "projects",
      "certificates",
      "socialLinks",
      "resumeData",
    ];

    const updates = {};
    for (const key of allowedFields) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const user = await userModel
      .findByIdAndUpdate(req.userId, updates, { new: true })
      .select("-password");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json({ message: "profile updated successfully", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const changePasswordController = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Both passwords are required" });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters" });
    }

    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const toggleSavedJobController = async (req, res) => {
  try {
    const { jobId } = req.params;
    const user = await userModel.findById(req.userId);

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const exists = user.savedJobs.some((id) => id.toString() === jobId);

    if (exists) {
      user.savedJobs = user.savedJobs.filter((id) => id.toString() !== jobId);
    } else {
      user.savedJobs.push(jobId);
    }

    await user.save();

    res.status(200).json({
      message: exists ? "Removed from saved jobs" : "Job saved successfully",
      saved: !exists,
      savedJobs: user.savedJobs,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

const getSavedJobsController = async (req, res) => {
  try {
    const user = await userModel
      .findById(req.userId)
      .populate("savedJobs")
      .select("savedJobs");

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    res.status(200).json(user.savedJobs || []);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "internal server error", error: error.message });
  }
};

module.exports = {
  registerController,
  loginController,
  profileController,
  updateProfileController,
  changePasswordController,
  toggleSavedJobController,
  getSavedJobsController,
};
