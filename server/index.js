const express =require('express');
const app= express();
var cors = require('cors')

app.use(cors());
app.get('/', (req,res)=>{
    res.send('hello')
   
})
app.listen(8080, ()=>{
    console.log("app running on port 8080");
})
console.log(app)