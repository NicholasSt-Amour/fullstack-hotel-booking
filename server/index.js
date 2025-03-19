/*
app.get('/', (req,res)=>{
    res.send('Hello World')
   
})
app.listen(8080, ()=>{
    console.log("app running on port 8080");
})
console.log(app)
*/

require('dotenv').config();
const schema = process.env.DB_NAME
const express = require('express');
const cors = require('cors');
const { Client } = require('pg');

const app = express();
app.use(cors());
app.use(express.json()); // Enables JSON body parsing

const client = new Client({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    port: process.env.DB_PORT,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

// Connect to PostgreSQL and start the server
client.connect()
    .then(() => {
        console.log("Connected to PostgreSQL");
    })
    .catch(err => {
        console.error("Database connection error:", err);
        process.exit(1); // Exit if DB connection fails
    });

// Start Express server after successful DB connection

// API route to fetch data
app.get('/', async (req, res) => {
    res.send('Hello! Visit http://localhost:8080/hotels for a list of hotels and http://localhost:8080/rooms for a list of all available rooms');
});

app.get('/hotels', async (req, res) => {
    try {        
        const result = await client.query(`SELECT * FROM "${schema}"."hotel";`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching hotels");
    }
});

app.get('/rooms', async (req, res) => {
    try {
        const result = await client.query(`SELECT * FROM "${schema}"."chambre_hotel";`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching rooms");
    }
});

app.get('/ottawa/cheap', async (req, res) => {
    try {
        const result = await client.query(`SELECT C.prix, C.type_vue, C.capacite, H.adresse FROM "${schema}".Chambre_Hotel AS C NATURAL JOIN "Projet".Hotel AS H WHERE C.prix < 200 and H.nom LIKE '%Ottawa%';`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database querry error:", err);
        res.status(500).send("Error fetching rooms in Ottawa that cost less than 200$")
    }
})

app.listen(8080, () => {
    console.log("App running on port 8080");
    console.log('Visit http://localhost:8080/');
});

console.log(app)

