const express = require("express");
const router = express.Router();

const upload = require("../utilities/upload");

const {
  createProduct,
  createManyProduct,
  getProduct,
  getSingleProduct,
  deleteProduct,
  changeProduct,
} = require("../controllers/product.Controller");

router.post("/", upload.single("image"), createProduct);

router.post("/bulk", upload.single("image"), createManyProduct);

router.get("/", getProduct);

router.get("/:id", getSingleProduct);

router.put("/:id", changeProduct);

router.delete("/:id", deleteProduct);

module.exports = router;
