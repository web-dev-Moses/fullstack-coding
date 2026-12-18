const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const KEY = process.env.SPECIAL_KEY;

// Create 
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    // const hashedPassword = await bcrypt.hash(password, 10);



    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });
    return res.status(201).json({
      message: "User successfully created",
      user,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: err.message,
    });
  }
};

// login 
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!User) return res.status(404).json("User not found");

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword)
      return res.status(401).json("Incorrect Password, Dry brain!!!");

    const token = jwt.sign(
      { userId: user._id, userEmail: user.email, role: user.role },
      KEY,
      {
        expiresIn: "30m",
      },
    );
    res.status(200).json(token);
  } catch (err) {
    console.error(err.message);
    res.status(500).json(err.message);
  }
};

// get User by Id
const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    res.status(200).json({
      message: "User found",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json(err.message);
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).json(err.message);
  }
};

const updateUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const updatedUser = await User.findByIdAndUpdate(req.params.id, {
      name,
      email,
      password,
      role,
    });
    console.log(updatedUser);
    res.status(200).json({ message: "User updated", updatedUser });
  } catch (err) {
    console.error(err.message);
    res.status(500).json(err.message);
  }
};

const deleteUser = async (req, res) => {
  try {
    // const { id } = req.params;

    await User.findByIdAndDelete(req.user.userId);
    res.status(200).json("User deleted");
  } catch (err) {
    console.error(err.message);
    res.status(500).json(err.message);
  }
};

module.exports = {
  createUser,
  loginUser,
  getUser,
  getUsers,
  updateUser,
  deleteUser,
};