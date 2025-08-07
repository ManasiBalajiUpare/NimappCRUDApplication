let categoryModel=require("../models/categoryModel.js");
exports.getNavBar=(req,res)=>{
    res.render("navbar.ejs");
}

exports.homePage=(req,res)=>{
    res.render("homepage.ejs");
};
exports.newCategory=(req,res)=>{
    res.render("addcategory.ejs",{msg:null});

};
exports.saveCategory=((req,res)=>{
    let {category_name}=req.body;
    console.log("req.body:", req.body);

    categoryModel.saveCategory(category_name)
    .then((result)=>{
        res.render("addcategory.ejs",{msg:result})
    }).catch((err)=>{
        res.render("addcategory.ejs",{msg:err});

    });
});
exports.getAllCategory = (req, res) => {
  categoryModel.getAllCategory()
    .then((result) => {
      res.render("viewallcategory.ejs", { categorylist: result });
    })
    .catch((err) => {
      res.send("Error fetching categories: " + err);
    });
};

exports.deleteCategory=(req,res)=>{
    const category_id=parseInt(req.query.category_id);
    categoryModel.deleteCategoryById(category_id)
    .then((result)=>{
        return categoryModel.getAllCategory();
    }).then((result)=>{
        return categoryModel.getAllCategory();
    }).then((category)=>{
        res.render("viewallcategory.ejs",{categorylist:category});
    }).catch((err)=>{
        res.render(err);
    })

    
}
exports.editCategoryPage = (req, res) => {
    const category_id = req.query.category_id;
    console.log("Received category_id:", category_id); 

    categoryModel.getCategoryById(category_id)
        .then((category) => {
            if (category.length === 0) {
                res.send("Category Not Found");
            } else {
                res.render("updatecategory.ejs", { category: category[0] });
            }
        })
        .catch((err) => {
            res.send("Error: " + err);
        });
};

exports.updateCategory = (req, res) => {
    const { category_id, category_name } = req.body;

    if (!category_id || !category_name || category_name.trim() === "") {
        return res.send("Invalid data submitted.");
    }

    categoryModel.updateCategoryById(category_id, category_name.trim())
        .then(() => {
            res.redirect("/viewallcategory");
        })
        .catch((err) => {
            res.send("Update failed<br><br><b>Error:</b> " + err);
        });
};
