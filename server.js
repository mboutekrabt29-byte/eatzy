const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname,"public")));
app.use(express.static(path.join(__dirname,"../frontend")));

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"eatzy"
});

db.connect(err=>{
if(err){
console.log(err);
return;
}
console.log("MySQL connecté");
});


app.get("/api/restaurants",(req,res)=>{

db.query("SELECT * FROM restaurants",(err,result)=>{
if(err) return res.status(500).json(err);

res.json(result);
});

});


app.get("/api/restaurants/:id/menus",(req,res)=>{

db.query(
"SELECT * FROM menus WHERE restaurant_id=?",
[req.params.id],
(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});


app.get("/api/restaurants/:id/avis",(req,res)=>{

db.query(
"SELECT * FROM avis WHERE restaurant_id=?",
[req.params.id],
(err,result)=>{

if(err) return res.status(500).json(err);

res.json(result);

});

});


app.listen(PORT,()=>{

console.log("Serveur lancé : http://localhost:"+PORT);

});