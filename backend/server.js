const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database("./fitness.db", (err) => {
    if (err) console.error(err.message);
    console.log("Connected to database.");
});

// Create users table
db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    password TEXT,
    email Text
)`);

// Login route
app.post("/login", (req, res) => {
    const { username, password } = req.body;
  
    db.get("SELECT * FROM users WHERE username = ? AND password = ?", [username, password], (err, row) => {
      if (!row) {
        return res.status(401).json({ error: "Invalid username or password" });
      }
      
      res.json({ success: true, username: row.username });
    });
  });
  app.post("/signup", (req, res) => {
    const { username, password, email } = req.body;
  
    db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
      if (err) {
        console.error("Database error during signup (SELECT):", err);
        return res.status(500).json({ error: "Database error" });
      }
      if (row) {
        return res.status(400).json({ error: "User already exists" });
      }
  
      db.run("INSERT INTO users (username, password, email) VALUES (?, ?, ?)", 
        [username, password, email], 
        (err) => {
          if (err) {
            console.error("Database error during signup (INSERT):", err);
            return res.status(500).json({ error: "Database error" });
          }
          res.json({ success: true });
        }
      );
    });
  });
  
// Start backend server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});

app.get("/profile/:username", (req, res) => {
    const { username } = req.params;
    console.log("Fetching profile for:", username); // Debugging log
  
    db.get("SELECT * FROM users WHERE username = ?", [username], (err, row) => {
      if (err) {
        console.error("Database error fetching profile:", err);
        return res.status(500).json({ error: "Database error" });
      }
  
      console.log("Database result:", row); // Debugging log
  
      if (!row) {
        return res.status(404).json({ error: "User not found" });
      }
  
      res.json({ username: row.username, email: row.email }); // Send user data
    });
  });
    