const sqlite3 = require("sqlite3").verbose();

// Connect to database
const db = new sqlite3.Database("backend/fitness.db", sqlite3.OPEN_READWRITE, (err) => {
  if (err) return console.error("Database connection error:", err);
  console.log("Connected to the database.");
});

// Fetch all users
db.all("SELECT * FROM users", [], (err, rows) => {
  if (err) {
    console.error("Error fetching users:", err);
    return;
  }
  console.log("Users in database:", rows);
});

// Close the database connection
db.close();
