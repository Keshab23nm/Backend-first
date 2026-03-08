const mongoose=require('mongoose');


function connectdb() {
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
           console.log('database ic connected....')
    })
}

module.exports=connectdb