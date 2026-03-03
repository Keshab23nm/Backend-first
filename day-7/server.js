
require('dotenv').config()
const app=require("./src/app")

const connectDb=require("./src/config/database");


connectDb()



app.listen(2000,()=>{
    console.log("server is created...")
})
