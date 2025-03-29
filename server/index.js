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

app.get('/commodites/:id', async (req, res) => {
    try {
        const chambre_id = parseInt(req.params.id, 10)
        const result = await client.query(
            `SELECT  C.nom as commodite, C.description
            From "${schema}".contient A
            NATURAL JOIN "${schema}".commodite C
            WHERE A.chambre_id = ${chambre_id};`);
        res.json(result.rows);
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching commodites");
    }
});

app.get('/NAS/:nas', async (req, res) => {
    try {
        const nas = req.params.nas
        const result = await client.query(
            `SELECT nas FROM "${schema}".client
            WHERE nas = $1`,[nas]);
           
            res.json({ exists: result.rows.length > 0 });
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send(`${err}, Error fetching nas`);
    }
});
app.post('/create-client', async (req, res) => {
    const { nas, date_enregistrement } = req.body;
    const now = new Date();
    const date = now.toISOString(); 

    const query = 
    `INSERT INTO "${schema}".client (nas, date_enregistrement)
    VALUES ($1, $2) RETURNING *;`

    const values = [nas, date];  

    try {
        const result = await client.query(query, values);
        res.json(result); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting client');
    }
});
app.post('/create-person', async (req, res) => {
    const { nas, prenom, nom, adresse } = req.body;
    
    const query = 
    `INSERT INTO "${schema}".personne (nas, prenom, nom, adresse)
    VALUES ($1, $2, $3, $4) RETURNING *;`

    const values = [nas, prenom, nom, adresse];

    try {
        await client.query(query, values);
        return res.status(201).json({ success: true }); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting client');
    }
})

app.post('/create-employee', async (req, res) => {
    const { nas } = req.body;
    
    const query = 
    `INSERT INTO "${schema}".employe (nas)
    VALUES ($1) RETURNING *;`

    const values = [nas];

    try {
        await client.query(query, values);
        return res.status(201).json({ success: true }); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting client');
    }
})

app.post('/reservation', async(req, res) => {
    const now = new Date(); 
    const date = now.toISOString(); 
    const {date_debut, date_fin, client_id, chambre_id, prix} = req.body;
    const status = 'En attente';

    if (!date_debut || !date_fin || !client_id || !chambre_id || !prix) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    const query = 
    `INSERT INTO "${schema}".reservation_chambre (date_reservation, date_debut, date_fin, status, client_id, chambre_id)
    VALUES ($1, $2, $3, $4, $5, $6) RETURNING *;`

    const values = [date, date_debut, date_fin, status, client_id, chambre_id];
    try {
        const result = await client.query(query, values);
        res.json(result.rows[0]); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).json({ error: 'Error inserting reservation' });
    }
})

// reservation to location
app.post('/create-employe', async (req, res) => {
    const { nas } = req.body;
    const now = new Date();
    const date = now.toISOString(); 

    const query = 
    `INSERT INTO "${schema}".employe (nas)
    VALUES ($1) RETURNING *;`

    const values = [nas];

    try {
        const result = await client.query(query, values);
        res.json(result); 
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting employeet');
    }
})

app.get("/reservations/:id", async (req, res) => {
    const { id } = req.params;  
    
    try {
        const result = await client.query(
            `SELECT * FROM "${schema}".reservation_chambre WHERE reservation_ID = $1`, 
            [id]
        );

       
        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Reservation not found" });
        } 
        const reservation = result.rows[0];
        const formattedReservation = {
            ...reservation,
            date_debut: new Date(reservation.date_debut).toISOString().split('T')[0],
            date_fin: new Date(reservation.date_fin).toISOString().split('T')[0]   
        };

        res.json(formattedReservation);
        
    } catch (error) {
        console.error("Error fetching reservation:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

  app.post('/location', async (req, res) => {
    const { checkInDate, checkOutDate, amount, paymentMethod, paymentStatus, clientID, roomNumber, employeeId, reservationId } = req.body;

    let reservationData = {};
    if (reservationId) {
        // Fetch reservation details from reservation_chambre
        const reservationQuery = `SELECT * FROM "${schema}".reservation_chambre WHERE reservation_id = $1;`;
        const reservationResult = await client.query(reservationQuery, [reservationId]);

        if (reservationResult.rows.length > 0) {
            reservationData = reservationResult.rows[0];
        } else {
            return res.status(404).json({ error: "Reservation not found" });
        }
    }

    const query = reservationId
     ? `
        INSERT INTO "${schema}".location (
            date_debut, date_fin, montant_total, 
            methode_paiement, status_payement, client_id, chambre_id, employe_id, reservation_id
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *;`
         : `
        INSERT INTO "${schema}".location (
            date_debut, date_fin, montant_total, 
            methode_paiement, status_payement, client_id, chambre_id, employe_id
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *;`
    const values = reservationId
        ? [reservationData.date_fin || checkInDate, reservationData.date_fin || checkOutDate, reservationData.prix || amount,  paymentMethod, paymentStatus, clientID,roomNumber, 
            employeeId, reservationId]
        : [reservationData.date_fin || checkInDate, reservationData.date_fin || checkOutDate, reservationData.prix || amount, paymentMethod, paymentStatus,clientID, roomNumber, employeeId];
    try {
        const result = await client.query(query, values);
        res.json(result.rows[0]);
    } catch (err) {
        console.error('Error inserting data:', err);
        res.status(500).send('Error inserting reservation');
    }
});



  
// Filtered rooms with specific parameters

app.post('/rooms', async (req, res) => {
    const filters = req.body;

    // Start building the SQL query
    let query = `
    SELECT 
      C.chambre_ID, 
      C.prix, 
      C.type_vue, 
      C.capacite, 
      C.extensible, 
      C.superficie, 
      H.nom AS hotel_nom, 
      H.classement, 
      P.nom AS probleme_nom, 
      P.description AS probleme_description
    FROM "${schema}"."chambre_hotel" C
    NATURAL JOIN "${schema}"."hotel" H 
    LEFT JOIN "${schema}"."a" A ON C.chambre_ID = A.chambre_ID
    LEFT JOIN "${schema}"."probleme" P ON A.nom = P.nom
    WHERE 1=1
    `;

    const values = [];
    let valueIndex = 1;

    // Function to add conditions dynamically
    const addCondition = (condition, value) => {
        if (value !== undefined && value !== null && value !== '') {
            query += ` AND ${condition}`;
            values.push(value);
            valueIndex++;
        }
    };

    // Filter for rooms with no problems
    if (filters.issues === 'okay') {
        query += ` AND P.nom IS NULL`;
    }

    // Add additional filters (capacity, hotelChain, etc.)
    if (filters.capacity) {
        addCondition('C.capacite >= $' + valueIndex, filters.capacity);
    }
    if (filters.hotelChain) {
        addCondition('H.chaine_ID = $' + valueIndex, filters.hotelChain);
    }
    if (filters.hotelCategory) {
        addCondition('H.classement = $' + valueIndex, filters.hotelCategory);
    }
    if (filters.priceMin) {
        addCondition('C.prix >= $' + valueIndex, filters.priceMin);
    }
    if (filters.priceMax) {
        addCondition('C.prix <= $' + valueIndex, filters.priceMax);
    }
    if (filters.viewType && filters.viewType !== '') {
        addCondition('C.type_vue = $' + valueIndex, filters.viewType);
    }
    if (filters.extendable !== undefined) {
        addCondition('C.extensible = $' + valueIndex, filters.extendable);
    }

    // If date filters are provided, ensure the room is available
    if (filters.startDate && filters.endDate) {
        query += `
        AND NOT EXISTS (
            SELECT 1
            FROM "${schema}"."reservation_chambre" R
            WHERE R.chambre_ID = C.chambre_ID
            AND (
                (R.date_debut <= $${valueIndex + 1} AND R.date_fin >= $${valueIndex})  -- Overlapping reservation check
            )
        )
        `;
        values.push(filters.startDate, filters.endDate);
        valueIndex += 2;
    }


    try {
        // Execute the query
        const result = await client.query(query, values);
        res.json({ rooms: result.rows });
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send("Error fetching filtered rooms");
    }
});

app.get('/manager/:nas', async (req, res) => {
    const nas = req.params.nas
    try {
        const result = await client.query(
            `SELECT hotel_id 
            FROM "${schema}".gere 
            WHERE gestionaire_id = $1`, 
            [nas]
        );

        if (result.rows.length < 1) {
            res.json(-1);
        } else {
            res.json(result.rows[0].hotel_id);
        }
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send(`${err}, Error fetching managing hotels`);
    }
});

app.get('/employe/:nas', async (req, res) => {
    try {
        const nas = req.params.nas
        const result = await client.query(
            `SELECT nas FROM "${schema}".employe
            WHERE nas = $1`,[nas]);
           
            res.json({ exists: result.rows.length > 0 });
    } catch (err) {
        console.error("Database query error:", err);
        res.status(500).send(`${err}, Error fetching nas`);
    }
});

//update information client

app.put('/update', async (req, res) => {
    const { section,nom, prenom, adresse, nas, chambre_id, prix, type_vue, capacité, extensible, superficie,hotel_id,hotel_nom,nombre_chambre,hotel_adresse,telephone,courriel,classement,chaine_id,ville } = req.body;

    console.log('Received update data:', { nom, prenom, adresse, nas, chambre_id });


    let roomResult = null;
    let hotelResult = null;
    let userResult = null;
    
    try {
        if (section=="chambre"){

        const roomResult = await client.query(
            `UPDATE "${schema}".chambre_hotel 
            SET prix = COALESCE($1, prix), 
                type_vue = COALESCE($2, type_vue), 
                capacite = COALESCE($3, capacite),
                extensible = COALESCE($4, extensible),
                superficie = COALESCE($5, superficie)
            WHERE chambre_id = $6
            RETURNING *`,
            [prix, type_vue, capacité, extensible, superficie, chambre_id]  
        );

 
        if (roomResult.rowCount === 0) {
            return res.status(404).json({ error: "Room not found." });
        }
    }
    else if (section=="hotel"){

        const hotelResult = await client.query(
            `UPDATE "${schema}".hotel 
            SET nom = COALESCE($1, nom), 
                nombre_chambres = COALESCE($2, nombre_chambres), 
                adresse = COALESCE($3, adresse),
                telephone = COALESCE($4, telephone),
                courriel = COALESCE($5, courriel),
                 classement = COALESCE($6, classement),
                  chaine_id = COALESCE($7, chaine_id),
                   ville = COALESCE($8, ville)
            WHERE hotel_id = $9
            RETURNING *`,
            [hotel_nom,nombre_chambre,hotel_adresse,telephone,courriel,classement,chaine_id,ville,hotel_id]  
        );
        if (hotelResult.rowCount === 0) {
            return res.status(404).json({ error: "hotel not found." });
        }
    }
    else{


        const userResult = await client.query(
            `UPDATE "${schema}".personne 
            SET nom = COALESCE($1, nom), 
                prenom = COALESCE($2, prenom), 
                adresse = COALESCE($3, adresse)
            WHERE nas = $4
            RETURNING *`,
            [nom, prenom, adresse, nas]
        );

        if (userResult.rowCount === 0) {
            return res.status(404).json({ error: "User not found." });
        }
    }

        res.status(200).json({
            message: "Information updated successfully",
            room: roomResult ? roomResult.rows : null,  
            user: userResult ? userResult.rows : null,  
            hotel: hotelResult ? hotelResult.rows : null,  
        });
    } catch (error) {
        console.error("Error updating room or user:", error);
        res.status(500).json({ error: "Internal server error" });
    }
});



app.listen(8080, () => {
    console.log("App running on port 8080");
    console.log('Visit http://localhost:8080/');
});

console.log(app)

