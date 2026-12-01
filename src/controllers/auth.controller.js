const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Auth = require("../model/auth.Model");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await Auth.findOne({ email });

    //Auth
    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    //Hash Password
    const hasshedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await Auth.create({
      name,
      email,
      password: hasshedPassword,
      role: role || "user",
    });
    res.status(201).json({ message: "user registerd successfuly" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "please provide email and password" });
    }
    const user = await Auth.findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: "invalid credentials" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "login successful", token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProfile = async (req, res) => {
  try {
    const user = await Auth.findById(req.user);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res
      .status(200)
      .json({ user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await Auth.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    await user.deleteOne();
    res.status(200).json({ message: "user deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "server error", error: err.message });
  }
};

module.exports = { registerUser, loginUser, getProfile, deleteUser };
