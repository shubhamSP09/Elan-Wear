import { v2 as cloudinary } from "cloudinary";

import productModel from "../models/productModel.js";
//add poduct fuction
const addProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
    } = req.body;

    const images = [];
    ["image1", "image2", "image3", "image4"].forEach((key) => {
      if (req.files[key]) images.push(req.files[key][0]);
    });

    // Upload images to Cloudinary
    const imagesUrl = await Promise.all(
      images.map(
        (file) =>
          new Promise((resolve, reject) => {
            cloudinary.uploader
              .upload_stream({ resource_type: "image" }, (error, result) => {
                if (error) return reject(error);
                resolve(result.secure_url);
              })
              .end(file.buffer);
          }),
      ),
    );

    const productData = {
      name,
      description,
      price: Number(price) || 0,
      category,
      subCategory,
      bestseller: bestseller === "true",
      sizes: sizes ? JSON.parse(sizes) : [],
      image: imagesUrl,
      date: Date.now(),
    };

    const product = new productModel(productData);
    await product.save();

    res.json({ success: true, message: "Product added", product });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

//function fo list product
const listProduct = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({ success: true, products });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

//remove product function
const removeProduct = async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: "Product removed" });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

//single product function
const singleProduct = async (req, res) => {
  try {
    const { productId } = req.body;
    const product = await productModel.findById(productId);
    res.json({ success: true, product });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};

export { addProduct, listProduct, removeProduct, singleProduct };
