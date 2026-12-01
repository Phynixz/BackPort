const Products = require("../model/product.Model");
const cloudinary = require("../config/cloudinary");

const createProduct = async (req, res) => {
  try {
    let image = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
      );
      image = result.secure_url;
    }
    const product = await Products.create({ ...req.body, image });
    res.status(201).json(product);
    // console.log(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const createManyProduct = async (req, res) => {
  try {
    let image = "";
    if (req.file) {
      const result = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
      );
      image = result.secure_url;
    }
    const product = await Products.insertMany(req.body, image);
    res.status(201).json(product, { message: "product added successfully" });
    // console.log(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await Products.find({});
    res.status(200).json({ message: "products loaded successfully", product });
  } catch (err) {
    res.status(500).json({ message: "failed to load products" });
  }
};

const getSingleProduct = async (req, res) => {
  try {
    const product = await Products.findById(req.params.id);
    if (!product) {
      return res.status(400).json({ message: "product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const changeProduct = async (req, res) => {
  try {
    const product = await Products.findByIdAndUpdate(req.params.id, req.body, {
      new: false,
    });
    if (!product) {
      return res.status(400).json({ message: "product not found" });
    }
    res.status(200).json(product);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Products.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404).json({ message: "products not found" });
    }
    res.status(200).json({ message: "product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createProduct,
  createManyProduct,
  getProduct,
  getSingleProduct,
  deleteProduct,
  changeProduct,
};
