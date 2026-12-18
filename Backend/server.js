require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const PORT = 2468;
const app = express();

// Built-In Middleware
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("DB connected"))
  .catch((err) => console.error(err.message));

// Custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} request made to ${req.url}`);
  next();
});

const userRouter = require("./routes/userRoutes");
app.use("/users", userRouter);

// Restful API Endpoints
// app.get("/", (req, res) => {
//   res.send("Welcome to Backend, your server don de ready!!!");
// });

// app.get("/users/:name", (req, res) => {
//   res.send(`Welcome ${req.params.name} we don de wait tire`);
// });



app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
