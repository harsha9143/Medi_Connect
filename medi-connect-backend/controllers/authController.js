const validator = require("validator");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const Doctor = require("../models/doctor");
const User = require("../models/user");

exports.userSignup = async (req, res) => {
  try {
    const { name, email, phone, password, confirmPassword } = req.body;

    if (!validator.matches(name, /^[A-Za-z\s]+$/)) {
      return res
        .status(400)
        .json({ message: "Name should contain only letters and spaces" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    if (!validator.isMobilePhone(phone)) {
      return res.status(400).json({ message: "Invalid Phone number" });
    }

    const user1 = await User.findOne({ email });
    if (user1) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user2 = await User.findOne({ phone });
    if (user2) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords does not match" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, phone, password: hashedPassword });
    await user.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.doctorSignup = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      specialization,
      hospital,
      password,
      confirmPassword,
    } = req.body;

    if (!validator.matches(name, /^[A-Za-z\s]+$/)) {
      return res
        .status(400)
        .json({ message: "Name should contain only letters and spaces" });
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({ message: "Invalid Email" });
    }

    if (!validator.isMobilePhone(phone)) {
      return res.status(400).json({ message: "Invalid Phone number" });
    }

    const user1 = await Doctor.findOne({ email });
    if (user1) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const user2 = await Doctor.findOne({ phone });
    if (user2) {
      return res.status(400).json({ message: "Email already exists" });
    }

    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ message: "Password does not match with confirm password" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const doctor = new Doctor({
      name,
      email,
      phone,
      password: hashedPassword,
      specialization,
      hospital,
    });
    await doctor.save();
    res.status(201).json({ message: "Doctor registered successfully" });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (role === "doctor") {
      const doctor = await Doctor.findOne({ email });
      if (!doctor) {
        return res.status(400).json({ message: "Email does not exist" });
      }

      const passwordMatch = await bcrypt.compare(password, doctor.password);
      if (!passwordMatch) {
        return res.status(400).json({ message: "Incorrect Password" });
      }

      const token = jwt.sign({ id: doctor._id.toString(), name: doctor.name });
      if (!token) {
        return res.status(400).json({ message: "Something went wrong" });
      }

      return res.status(200).json({ message: "Login successful", token });
    } else {
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ message: "Email does not exist" });
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        return res.status(400).json({ message: "Incorrect Password" });
      }

      const token = jwt.sign({ id: user._id.toString(), name: user.name });
      if (!token) {
        return res.status(400).json({ message: "Something went wrong" });
      }

      return res.status(200).json({ message: "Login successful", token });
    }
  } catch (error) {
    console.log("error");
    res.status(500).json({ message: "Internal Server Error" });
  }
};
