

const express=require("express");

const noteModel=require('./model/notes.model')

const app=express()

app.use(express.json())


app.post('/notes',async (req,res)=>{
    const {titel,description}=req.body

    const note=await noteModel.create({
        titel,description
    })

    res.status(201).json({
        message:"data  gate....."
    })

})






module.exports=app