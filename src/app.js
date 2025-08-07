let express=require("express");
let bodyparser=require("body-parser");
let router=require("../src/routes/router.js");
let conn=require("../db.js");
let app=express();
app.use(express.static("public"));//inbuilt middlwware
app.use(bodyparser.urlencoded({extended:true}));
app.use(bodyparser.json());
app.use("/",router);

app.set('view engine','ejs');

module.exports=app;