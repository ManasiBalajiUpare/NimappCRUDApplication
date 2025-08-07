 require("dotenv").config();
let conn=require("../../db.js");

exports.saveCategory=(category_name)=>{
    return new Promise((resolve,reject)=>{
        conn.query("insert into category(  category_name) values(?)",[category_name],(err,result)=>{
            if(err){
                reject("Category Not Added....... "+err.message);
            }
            else{
                resolve("Category  Added Sucessfully.......");
            }
        });
    });

}
exports.getAllCategory=(req,res)=>{
    return new Promise((resolve,reject)=>{
        conn.query("select *from category",(err,result)=>{
            if(err){
                reject(err);
            }
            else{

                resolve(result);
            }
    
            
        });
    })
}
exports.deleteCategoryById = (category_id) => {
    return new Promise((resolve, reject) => {
        conn.query("delete from category WHERE category_id = ?", [category_id], (err, result) => {
            if (err) {
                reject("Delete failed: " + err.message);
            } else {
                resolve("Category Deleted Successfully");
            }
        });
    });
};

exports.getCategoryById = (category_id) => {
    return new Promise((resolve, reject) => {
        conn.query("SELECT * FROM category WHERE category_id = ?", [category_id], (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            }
        });
    });
};

exports.updateCategoryById = (category_id, category_name) => {
    return new Promise((resolve, reject) => {
        conn.query("UPDATE category SET category_name = ? WHERE category_id = ?", [category_name, category_id], (err, result) => {
            if (err) {
                reject("Update failed: " + err.message);
            } else {
                resolve("Category updated successfully.");
            }
        });
    });
};
