
const mongoose=require('mongoose');


 function  connectdb(){
   mongoose.connect(process.env.MONGO_URI)
   .then((res)=>{
console.log("dtata base is connected...");
   })
     
}


module.exports=connectdb
