const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");

const app = express();
const SECRET = "super_secret_key_123";

app.use(express.json());
app.use(cors());

/* db connection */

const db = mysql.createConnection({
  host: process.env.DB_HOST || "mysql",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "root",
  database: process.env.DB_NAME || "eventzen_db"
});

// Retry 
function connectWithRetry() {
  db.connect((err) => {
    if (err) {
      console.log("Waiting for MySQL... retrying in 5 sec");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("Connected to MySQL");
    }
  });
}

connectWithRetry();

/* register userr */

app.post("/register", async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email & password required" });
  }

  try {
    db.query(
      "SELECT * FROM Users WHERE email = ?",
      [email],
      async (err, results) => {
        if (err) return res.status(500).send(err);

        if (results.length > 0) {
          return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
          [email, hashedPassword, role || "Customer"],
          (err) => {
            if (err) return res.status(500).send("DB Error");

            res.json({ message: "User registered successfully" });
          }
        );
      }
    );
  } catch (error) {
    res.status(500).send("Server error");
  }
});

/* login */

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM Users WHERE email = ?",
    [email],
    async (err, results) => {
      if (err) return res.status(500).send(err);

      if (results.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = results[0];

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: "Wrong password" });
      }

      const token = jwt.sign(
        {
          userId: user.id,
          role: user.role
        },
        SECRET,
        { expiresIn: "1h" }
      );

      res.json({
        message: "Login successful",
        token,
        role: user.role
      });
    }
  );
});



app.listen(5000, () => {
  console.log("Auth service running on http://localhost:5000");
});