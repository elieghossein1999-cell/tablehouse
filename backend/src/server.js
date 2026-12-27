import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import pool from "./config/db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ALLOWED_SLOTS = ["12:00", "14:00", "18:00", "20:00"];

app.use(cors());
app.use(express.json());

function isPastSlot(dateStr, timeSlot) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  if (dateStr < today) return true;
  if (dateStr === today && timeSlot) {
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    return timeSlot <= currentTime;
  }
  return false;
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: token missing" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// 1. POST /api/auth/register
app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email",
      [name, email, hashedPassword],
    );

    res.status(201).json({ user: result.rows[0] });
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ message: "Email already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// 2. POST /api/auth/login
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.status(200).json({
      token,
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 3. GET /api/auth/me
app.get("/api/auth/me", verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email FROM users WHERE id = $1",
      [req.user.id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 4. GET /api/menu
app.get("/api/menu", async (req, res) => {
  try {
    const { category } = req.query;

    let result;
    if (category && category !== "All") {
      result = await pool.query(
        "SELECT * FROM menu_items WHERE category = $1 ORDER BY id",
        [category],
      );
    } else {
      result = await pool.query("SELECT * FROM menu_items ORDER BY id");
    }

    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 5. GET /api/tables
app.get("/api/tables", async (req, res) => {
  try {
    const { date, time_slot, guests } = req.query;

    if (date && time_slot) {
      if (isPastSlot(date, time_slot)) {
        return res.status(200).json([]);
      }

      const partySize = Number(guests) || 1;
      const result = await pool.query(
        `SELECT * FROM tables
         WHERE capacity >= $1
         AND id NOT IN (
           SELECT table_id FROM reservations WHERE date = $2 AND time_slot = $3
         )
         ORDER BY capacity, id`,
        [partySize, date, time_slot],
      );
      return res.status(200).json(result.rows);
    }

    const result = await pool.query("SELECT * FROM tables ORDER BY id");
    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 6. GET /api/reservations
app.get("/api/reservations", verifyToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.id, r.table_id, t.table_number, TO_CHAR(r.date, 'YYYY-MM-DD') AS date, r.time_slot, r.guests
       FROM reservations r
       JOIN tables t ON r.table_id = t.id
       WHERE r.user_id = $1
       ORDER BY r.date, r.time_slot`,
      [req.user.id],
    );

    res.status(200).json(result.rows);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// 7. POST /api/reservations
app.post("/api/reservations", verifyToken, async (req, res) => {
  try {
    const { table_id, date, time_slot, guests } = req.body;

    if (!table_id || !date || !time_slot || !guests) {
      return res
        .status(400)
        .json({ message: "All reservation fields are required" });
    }

    if (!ALLOWED_SLOTS.includes(time_slot)) {
      return res.status(400).json({ message: "Invalid dining time slot" });
    }

    if (isPastSlot(date, time_slot)) {
      return res
        .status(400)
        .json({ message: "Cannot reserve a table for a past date or time" });
    }

    const tableResult = await pool.query("SELECT * FROM tables WHERE id = $1", [
      table_id,
    ]);
    if (tableResult.rows.length === 0) {
      return res.status(404).json({ message: "Table not found" });
    }

    if (Number(guests) > tableResult.rows[0].capacity || Number(guests) < 1) {
      return res
        .status(400)
        .json({ message: "Guest count exceeds table capacity" });
    }

    const result = await pool.query(
      `INSERT INTO reservations (user_id, table_id, date, time_slot, guests)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, user_id, table_id, TO_CHAR(date, 'YYYY-MM-DD') AS date, time_slot, guests`,
      [req.user.id, table_id, date, time_slot, guests],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({
        message: "This table is already booked for that date and time slot",
      });
    }
    res.status(500).json({ message: "Server error" });
  }
});

// 8. DELETE /api/reservations/:id
app.delete("/api/reservations/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM reservations WHERE id = $1 AND user_id = $2 RETURNING *",
      [id, req.user.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Reservation not found" });
    }

    res.status(200).json({ message: "Reservation cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
