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
        const result = await client.query(`SELECT * FROM "${schema}"."chambre_hotel" NATURAL JOIN "${schema}"."hotel";`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching rooms");
    }
});

app.get('/rooms/:id', async (req, res) => {
    try {
        const chambre_id = parseInt(req.params.id, 10)
        const result = await client.query(
            `SELECT C.chambre_id, C.prix, C.type_vue, C.capacite, 
                C.extensible, C.superficie, 
                H.nom, H.adresse, H.telephone, H.courriel, 
                H.ville
            From "${schema}".chambre_hotel C
            NATURAL JOIN "${schema}".hotel H
            WHERE C.chambre_id = ${chambre_id};`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching rooms");
    }
});

app.get('/problemes/:id', async (req, res) => {
    try {
        const chambre_id = parseInt(req.params.id, 10)
        const result = await client.query(
            `SELECT  P.nom as probleme, P.description
            From "${schema}".a A
            NATURAL JOIN "${schema}".probleme P
            WHERE A.chambre_id = ${chambre_id};`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching rooms");
    }
});
// reservation to location
app.post('/reservations', async (req, res) => {
    const { checkInDate, checkOutDate, amount, paymentMethod, paymentStatus, clientID, reservationId } = req.body;

   
    const query = reservationId
        ? `
        INSERT INTO "${schema}".location (
            date_debut, date_fin, montant_total, 
            methode_paiement, status_payement, client_id, reservation_id
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;`
        : `
        INSERT INTO "${schema}".location (
            date_debut, date_fin, montant_total, 
            methode_paiement, status_payement, client_id
        )
        VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;`;

    const values = reservationId
        ? [checkInDate, checkOutDate, amount, paymentMethod, paymentStatus, clientID, reservationId]
        : [checkInDate, checkOutDate, amount, paymentMethod, paymentStatus, clientID];

    try {
        const result = await client.query(query, values);
        res.json(result.rows[0]); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting reservation');
    }
});


  
// Filtered rooms with specific parameters
/*
app.post('/rooms', async (req, res) => {
    const filters = req.body;

    let query = `SELECT * FROM "${schema}"."chambre_hotel" WHERE 1=1`;
    const values = [];

    // // Add filters dynamically to the query
    // if (filters.startDate && filters.endDate) {
    //     query += ' AND start_date >= $1 AND end_date <= $2';
    //     values.push(filters.startDate, filters.endDate);
    // }
    // if (filters.capacity) {
    //     query += ' AND capacity >= $3';
    //     values.push(filters.capacity);
    // }
    // if (filters.hotelChain) {
    //     query += ' AND hotel_chain_id = $4';
    //     values.push(filters.hotelChain);
    // }
    // if (filters.hotelCategory) {
    //     query += ' AND hotel_category_id = $5';
    //     values.push(filters.hotelCategory);
    // }
    // if (filters.priceMin) {
    //     query += ' AND price >= $6';
    //     values.push(filters.priceMin);
    // }
    // if (filters.priceMax) {
    //     query += ' AND price <= $7';
    //     values.push(filters.priceMax);
    // }
    // if (filters.viewType) {
    //     query += ' AND view_type = $8';
    //     values.push(filters.viewType);
    // }
    // if (filters.amenities && filters.amenities.tv) {
    //     query += ' AND amenities @> $9';
    //     values.push('["tv"]');
    // }
    // if (filters.amenities && filters.amenities.airConditioning) {
    //     query += ' AND amenities @> $10';
    //     values.push('["airConditioning"]');
    // }
    // if (filters.amenities && filters.amenities.refrigerator) {
    //     query += ' AND amenities @> $11';
    //     values.push('["refrigerator"]');
    // }
    // if (filters.extendable) {
    //     query += ' AND extendable = $12';
    //     values.push(true);
    // }
    // if (filters.issues) {
    //     query += ' AND issues = $13';
    //     values.push(filters.issues);
    // }

    try {
        const result = await client.query(query, values);
        res.json({ rooms: result.rows });
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching filtered rooms");
    }
});
*/
app.listen(8080, () => {
    console.log("App running on port 8080");
    console.log('Visit http://localhost:8080/');
});

console.log(app)

