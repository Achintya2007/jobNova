const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      default: "",
    },
    subject: {
      type: String,
      default: "",
    },
    message: {
      type: String,
      default: "",
    },
    type: {
      type: String,
      enum: ["contact", "newsletter"],
      default: "contact",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);
