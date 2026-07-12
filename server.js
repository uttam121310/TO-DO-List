const express= require('express');
const app=express();
app.use(express.json())
app.get('/',(req,res)=>{
    res.status(304).send({
        message:"hello world"
    })
})
app.post('/registered',(req,res) =>{
    const{username,email,password,mobile_no}=req.body;
    
})
app.post('/login',(req,res)=>{
    const {username,password}=req.body;
 res.status(201).send({
    username:username,
    password:password
 })
})

app.listen(3000, () =>{
    console.log('hello express!');
    return ;
})
app.exit;
