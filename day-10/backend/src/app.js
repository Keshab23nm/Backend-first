const express=require('express');
const morgan=require('morgan');
const connectdb=require("./connectdb/db")
const notemodel=require('./model/model.note')
const cors=require('cors')
const static=require('static')
require('dotenv').config()
const path =require('path')

// morgan()
connectdb()
const app=express()
app.use(express.json())
app.use(cors())
app.use(express.static('./public'))


app.post('/note', async (req,res)=>{
 const {title,description}=req.body

await notemodel.create({
    title,description
 })

 res.status(201).json({
    massege:"note add sucessfully..."
 })

})

app.get("/note",async (req,res)=>{

    const notes= await notemodel.find()
    
    res.status(200).json({
        massege:"note gated sucessfully..",
        notes
    })
})


app.delete('/note/:id',async (req,res)=>{

const indx=req.params.id;

const deletenote= await notemodel.findByIdAndDelete(indx)

res.status(200).json({
    massege:"note deleted sucess...",
    deletenote
})


})


app.patch('/note/:id', async (req,res)=>{
const indx=req.params.id
const{description}=req.body

await notemodel.findByIdAndUpdate(indx,{description})

res.status(200).json({
    massege:"note updated sucesfully...."
})

})

console.log(__dirname)
app.use('*name',(req,res)=>{
    res.sendFile(path.join(__dirname, "..", '/public/index.html'))
})
module.exports=app
