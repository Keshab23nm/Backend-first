const express= require('express');

const app=express(); /*  server created */

app.use(express.json())
const note=[];

app.post("/nots",(req,res)=>{
    note.push(req.body);
    res.send("added....");
})

app.get("/nots",(req,res)=>{
    res.send(note);
})


app.delete("/nots/:indx",(req,res)=>{
  console.log(req.params);  

  delete note[req.params.indx]

  res.send("note  deleted  successfully ");
})

app.patch("/nots/:indx",(req,res)=>{
    note[req.params.indx].desc = req.body.desc

    res.send("updated successfull.....")
})
module.exports=app




