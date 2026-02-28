const express=require('express');

const app=express();
app.use(express.json())

const note=[];

app.post('/home',(req,res)=>{
    res.send("node created");
    console.log(req.body);

    note.push(req.body)
})

app.get('/home',(req,res)=>{
  res.send(note)
})


app.get("/about",(req,res)=>{
    res.send({messege : "this is about", note});
    console.log(note)
    // res.send(note)
})

app.listen(2000);