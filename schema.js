const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
  },
  roles: {
    type: [String],
    default: ["User"]
  },
  profile: {
    firstName: {
      type: String
    },
    lastName: {
      type: String
    },
    age: {
      type: Number
    }
  },
  acitivity: {
    lastLogin: {
      type: Date
    }
  }
}, {timestamps: true});

module.exports = mongoose.model("User", userSchema);