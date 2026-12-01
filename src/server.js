require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const nodemon = require("nodemon");
const connectDB = require("./config/db");
// const Products = require("./model/productModel");
const productRoutes = require("./routes/product.Routes");
const authRoutes = require("./routes/auth.Routes");

// CORS cross origin resource sharing
// elmet middle ware is used to protect appliaction by setting https

// app.use(helmet());
connectDB();

// MODEL VIEW CONTROLLER (MVC)

// custom middlewareer

// create instance of express
const app = express();

const PORT = process.env.PORT || 5001;

// function middleWare(re, res, next) {
//   //Perform Operation
//   next();
// }
app.use(
  cors({
    origin: "http://localhost:5174",
  }),
);

app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`server is running on potr ${PORT}`);
});

// Create products
// app.post("/api/products");

// app.get("/api/products");

// app.get("/api/products/:id");

// app.put("/api/products/:id");

// app.delete("/api/products/:id");

// express.urlencoded()
// express.static('public')

// const logger = (req, res, next) => {
//   console.log(`${new Date().toISOString}-${req.metod}- ${req.url}`);
//   next();
// };

// app.use(logger());

// let products = [
//   {
//     id: 1,
//     name: "phones",
//     price: 50,
//     catgory: "gadget",
//     inStock: true,
//   },
//   {
//     id: 2,
//     name: "Tab",
//     price: 200,
//     catgory: "gadget",
//     inStock: false,
//   },
// ];

// app.get("/", (req, res) => {
//   res.send("welcome to Micheal");
// });
// app.get("/products", (req, res) => {
//   res.status(200).json({ message: "products recieved succesfully", products });
// });

// app.post("/products", (req, res) => {
//   const { name, price, catgory } = req.body;
//   if (!name || price === undefined || !category) {
//     return res
//       .status(400)
//       .json({ message: "please provide name price and category" });
//   }

//   const newProduct = {
//     id: Date.now(),
//     name,
//     price: Number(price),
//     catgory,
//     inStock: true,
//   };
//   products.push(newProduct);
//   res.status(201).json({ message: "products created succesfully", products });
// });

// app.get("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find((item) => item.id === id);

//   if (!product) {
//     return res.status(404).json({ message: "product not found" });
//   }

//   res.status(200).json({ message: "products found succesfully", product });
// });

// // For Put

// app.patch("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find((item) => item.id === id);

//   if (!product) {
//     return res.status(404).json({ message: "produce not found" });
//   }
//   // res.status(200).json({ message: "produce found successfully" });

//   const { name, price, catgory } = req.body;
//   if (!name || price === undefined || !catgory) {
//     return res.status(400).json({ message: "provide name price and category" });
//   }

//   product.name = name;
//   product.price = Number(price);
//   product.catgory = catgory;

//   res.status(200).json({ message: "produce updated successfully", product });
// });

// // For Put
// app.put("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find((item) => item.id === id);

//   if (!product) {
//     return res.status(404).json({ message: "product not found" });
//   }

//   const { name, price, catgory } = req.body;
//   if (!name || price === undefined || !catgory) {
//     return res
//       .status(400)
//       .json({ message: "please update value appropriately" });
//   }

//   product.name = name;
//   product.price = Number(price);
//   product.catgory = catgory;

//   res.status(200).json({ message: "product upfdaated successfully" });
// });

// // for Delete
// app.delete("/products/:id", (req, res) => {
//   const id = Number(req.params.id);
//   const product = products.find((item) => item.id === id);

//   if (!product) {
//     return res.status(404).json({ message: "product not found" });
//   }

//   const { name, price, catgory } = req.body;
//   if (!name || price === undefined || !catgory) {
//     return res.status(404).json({ message: "provide valid information" });
//   }

//   product.name = "";
//   product.price = "";
//   product.catgory = "";
//   product.inStock;
//   ("");

//   res.status(200).json({ message: "products deleted successfully" });
// });

// //Third Party Middleware

// app.use(express.json());
// app.use(morgan("dev"));
// app.use(
//   cors({
//     origin: "http://localhost:5174",
//   }),
// );

// // app.get("/", (req, res) => {
// //   res.send("welcome to our first express server");
// // });

// // app.get("/student", (req, res) => {
// //   res.json({
// //     name: "Alhassan",
// //     course: "Backend Development",
// //     age: 20,
// //   });
// //   res.status(200).json({ message: "student received successfully" });
// //   //   console.log();
// // });

// // res.redirect
// // res.sendstatus

// app.use((req, res, next) => {
//   res.status(404).send("oops psge does not exist");
// });

// //Routing

// // Route Parameters
// // app.get("/student/:id", (req, res) => {
// //   res.send(`Student id is ${req.params.id}`);
// // });

// //Query Params
// // app.get("/student", (req, res) => {
// //   const course = req.query.course;
// // });

// // cors-- Cross origin resource shring
