const  mongoose=require('mongoose')


const noteSchema=new mongoose.Schema({
  titel:String,
    description: String
})


const noteModel= mongoose.model('notes',noteSchema)


module.exports=noteModel