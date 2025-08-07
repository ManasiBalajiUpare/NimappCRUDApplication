require("dotenv").config();
let mysql=require("mysql2");
const conn=mysql.createConnection({
    host:process.env.db_host,
    user:process.env.db_user,
    password:process.env.db_password,
    database:process.env.db_name

});
conn.connect((err)=>{
    if(err){
        console.log("Database is not connected check your database logic");
    }
    else{
        console.log("Database conncted sucessfully");
    }
});
module.exports=conn;