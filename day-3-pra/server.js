const express=require('express');

const app=express();

const note=[];
app.use(express.json())
app.post('/home',(req,res)=>{
 
note.push(req.body);

res.send("added ...");

})

app.get("/home",(req,res)=>{
res.send(note);
})

app.get('/home',(req,res)=>{
    res.send("working..");
})


app.listen(3000)
