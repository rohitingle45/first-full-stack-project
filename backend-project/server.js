const express = require('express');
const port = 4000;
const app = express();

app.get('/',(req,res)=>{
    res.send('<h1>Server is Ready</h1>');
});

app.get('/api/students',(req,res)=>{
    const students = [
        {
           name:'Yogesh Ingle',
           degree:'BE(CSE)',
           city:'Akola'
        },
        {
           name:'Divya Ingle',
           degree:'BTECH(FOOD)',
           city:'Akola'
        },
        {
           name:'Rohit Ingle',
           degree:'BE(CSE)',
           city:'Akola'
        }
    ];
    res.send(students);
});

app.listen(port,()=>{
    console.log(`server started at http://localhost:${port}/`);   
});