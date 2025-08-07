let express=require("express");
let categoryCtrl=require("../controller/categoryCtrl.js");
let productctrl=require("../controller/productctrl.js");
let router=express.Router();
router.get("/navbar",categoryCtrl.getNavBar);
router.get("/",categoryCtrl.homePage);
router.get("/addcategory",categoryCtrl.newCategory);
router.post("/addcategory",categoryCtrl.saveCategory);
router.get("/viewallcategory",categoryCtrl.getAllCategory);
router.get("/deletecategory",categoryCtrl.deleteCategory);
router.get("/editcategory",categoryCtrl.editCategoryPage);
router.post("/updatecategory",categoryCtrl.updateCategory)


/************************ productroutes******************************************* */
router.get("/addnewproduct",productctrl.addNewProduct);
router.post("/addnewproduct",productctrl.saveProduct);
router.get("/viewallproduct",productctrl.getAllProducts);
router.get("/deleteproduct",productctrl.deleteProduct);
router.get("/editproduct",productctrl.editProductPage);
router.post("/updateproduct",productctrl.updateProduct)


module.exports=router;

