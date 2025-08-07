const productModel = require("../models/productModel");
const categoryModel = require("../models/categoryModel");


exports.addNewProduct = (req, res) => {
  categoryModel.getAllCategory()
    .then((categories) => {
      res.render("addnewproduct.ejs", { categorylist: categories, msg: "" });
    })
    .catch(() => {
      res.render("addnewproduct.ejs", { categorylist: [], msg: "Error loading categories" });
    });
};


exports.saveProduct = (req, res) => {
  const { product_name, category_id, price, quantity } = req.body;

  productModel.saveProduct(product_name, category_id, price, quantity)
    .then(() => {
      return categoryModel.getAllCategory();
    })
    .then((categories) => {
      res.render("addnewproduct.ejs", { categorylist: categories, msg: "Product saved!" });
    })
    .catch(() => {
      res.render("addnewproduct.ejs", { categorylist: [], msg: "Error saving product" });
    });
};


exports.getAllProducts = (req, res) => {
  productModel.getAllProducts()
    .then((products) => {
      res.render("viewallproducts.ejs", { productlist: products, msg: "" });
    })
    .catch(() => {
      res.render("viewallproducts.ejs", { productlist: [], msg: "Error fetching products" });
    });
};


exports.deleteProduct = (req, res) => {
  const product_id = parseInt(req.query.product_id);

  productModel.deleteProductById(product_id)
    .then(() => productModel.getAllProducts())
    .then((products) => {
      res.render("viewallproducts.ejs", { productlist: products, msg: "Product deleted!" });
    })
    .catch(() => {
      res.render("viewallproducts.ejs", { productlist: [], msg: "Error deleting product" });
    });
};
exports.editProductPage = (req, res) => {
    const product_id = req.query.product_id;

    Promise.all([
        productModel.getProductById(product_id),
        categoryModel.getAllCategory()
    ])
    .then(([products, categories]) => {
        if (products.length === 0) {
            res.send("Product Not Found");
        } else {
            res.render("updateproduct.ejs", {
                product: products[0],
                categorylist: categories
            });
        }
    })
    .catch((err) => {
        res.send("Error: " + err);
    });
};

exports.updateProduct = (req, res) => {
    const { product_id, product_name, category_id, price, quantity } = req.body;

    productModel.updateProductById(product_id, product_name, category_id, price, quantity)
        .then(() => {
            res.redirect("/viewallproduct");
        })
        .catch((err) => {
            res.send("Update failed: " + err);
        });
};
