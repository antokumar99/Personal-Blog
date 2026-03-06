const db = require("./config/db");

// SQL for users table
const userTable = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT
);
`;

// SQL for posts table
const postTable = `
CREATE TABLE IF NOT EXISTS posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  content TEXT,
  author_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
`;

// Initialize tables
db.serialize(() => {
  db.run(userTable, (err) => {
    if (err) console.error("Error creating users table:", err.message);
    else console.log("Users table created successfully");
  });

  db.run(postTable, (err) => {
    if (err) console.error("Error creating posts table:", err.message);
    else console.log("Posts table created successfully");
  });
});

db.close((err) => {
  if (err) console.error(err.message);
  else console.log("Database connection closed");
});