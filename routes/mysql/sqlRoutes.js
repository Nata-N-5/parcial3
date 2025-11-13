const express = require("express");
const SqlService = require("../../services/sqlService");

const router = express.Router();


// ========== POST entry to table ==========

/////////////////////////////TRANSMILENIO ////////////////////
//POST user
router.post('/post-user', async (req, res) => { 
  const {cedula, name, balance, trips } = req.body;  
  if (!cedula || !name || !balance|| !trips) {
    return res.status(400).send("Missing fields."); 
  }

  const db = new SqlService();
  //const tableName = "test_table" 
  try { 
    await db.connectToDb(); 
    await db.query(
      `INSERT INTO menu (cedula, name, balance, trips) VALUES (?, ?, ?, ?)`, 
      [cedula, name, balance, trips]
    );
    res.status(200).send("Entry created");
  } catch (err) { 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { 
    await db.closeConnection();
  }
});

//POST trip
router.post('/post-trip', async (req, res) => { 
  const {id_trip, type_of_bus, user_cedula} = req.body;  
  if (!id_trip|| !type_of_bus|| !user_cedula) {
    return res.status(400).send("Missing fields."); 
  }

  const db = new SqlService();
  //const tableName = "test_table" 
  try { 
    await db.connectToDb(); 
    await db.query(
      `INSERT INTO menu (id_trip, type_of_bus, user_cedula) VALUES (?, ?, ?)`, 
      [id_trip, type_of_bus, user_cedula]
    );
    res.status(200).send("Entry created");
  } catch (err) { 
    console.error("SQL error:", err);
    res.status(500).send("Error creating entry.");
  } finally { 
    await db.closeConnection();
  }
});

///GET ALL USER
router.get('/get-all-user', async (req, res) => { 
  const db = new SqlService(); 
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const data = await db.query(`SELECT * FROM user`); 
    res.status(200).json(data); 
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally {
    await db.closeConnection(); 
  }
});

///GET ALL TRIP
router.get('/get-all-trip', async (req, res) => { 
  const db = new SqlService(); 
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const data = await db.query(`SELECT * FROM trip`); 
    res.status(200).json(data); 
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error fetching data.");
  } finally {
    await db.closeConnection(); 
  }
});

//GET ONE USER
router.get('/get-one-user/:cedula', async (req, res) => { 
  const db = new SqlService();
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM menu WHERE cedula = ? `,
      [req.params.cedula] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});


//GET ONE TRIP
router.get('/get-one-trip/:id_trip', async (req, res) => { 
  const db = new SqlService();
  //const tableName = "test_table"
  try {
    await db.connectToDb();
    const result = await db.query(
      `SELECT * FROM menu WHERE id_trip = ? `,
      [req.params.id_trip] 
    );
    await db.closeConnection();

    if (result.length === 0) {
      res.status(404).send("Entry not found.");
    } else {
      res.status(200).json(result[0]);
    }
  } catch (err) {
    console.error("SQL error:", err);
    res.status(500).send("Error retrieving info.");
  }
});
module.exports = router;