const express=require('express');
const notemodel=require('./model/note.model')
const cors=require('cors')
const app=express()

app.use(express.json())

app.use(cors())
app.post('/note', async (req,res)=>{
 const {title,description}=req.body

    const notes=await notemodel.create({
        title,description
    })

    res.status(201).json({
        massege:"note added success fully...",

    })

})


app.get('/note',async(req,res)=>{
const note=await notemodel.find()
    res.status(200).json({
        massege:"data gate sucessfull...",
        note
    })
})


app.delete('/note/:id',async (req,res)=>{
 const id= req.params.id;

 await notemodel.findByIdAndDelete(id)

 res.status(200).json({
    massege:"note deleted sucessfully",
    
 })

})

app.patch('/note/:id',async (req,res)=>{

    const id=req.params.id;
    const{description}=req.body

    await notemodel.findByIdAndUpdate(id,{description})

    res.status(200).json({
        massege:"note updated sucessfully...."
    })
})


module.exports=app