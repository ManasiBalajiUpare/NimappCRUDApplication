require("dotenv").config();
let conn = require("../../db.js");

exports.saveProduct = (product_name, category_id, price, quantity) => {
  return new Promise((resolve, reject) => {
    conn.query("INSERT INTO products (product_name, category_id, price, quantity) VALUES (?, ?, ?, ?)",
      [product_name, category_id, price, quantity],
      (err, result) => {
        if (err) {
          reject("Product Not Added: " + err.message);
        } else {
          resolve("Product Added Successfully");
        }
      }
    );
  });
};
// productmodel.js
exports.getAllProducts = () => {
  return new Promise((resolve, reject) => {
    conn.query(
      `SELECT p.*, c.category_name 
       FROM products p 
       LEFT JOIN category c ON p.category_id = c.category_id`,
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
};



exports.deleteProductById = (product_id) => {
  return new Promise((resolve, reject) => {
    conn.query("DELETE FROM products WHERE product_id = ?", [product_id], (err, result) => {
      if (err) {
        reject("Delete failed: " + err.message);
      } else {
        resolve("Product Deleted Successfully");
      }
    });
  });
};
exports.getProductById = (product_id) => {
    return new Promise((resolve, reject) => {
        conn.query("SELECT * FROM products WHERE product_id = ?", [product_id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};
exports.updateProductById = (product_id, product_name, category_id, price, quantity) => {
  return new Promise((resolve, reject) => {
    conn.query("UPDATE products SET product_name = ?, category_id = ?, price = ?, quantity = ? WHERE product_id = ?",
      [product_name, category_id, price, quantity, product_id],
      (err, result) => {
        if (err) {
          reject("Update failed: " + err.message);
        } else {
          resolve("Product updated successfully.");
        }
      }
    );
  });
};


