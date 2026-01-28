const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// ===== DB DIR =====
const dbDir = path.join(__dirname, "../db");
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir);

const dbPath = path.join(dbDir, "todo.db");
console.log("DB PATH =", dbPath);

// ===== OPEN DB =====
const db = new sqlite3.Database(dbPath, err => {
    if (err) console.error(err);
    else console.log("✅ SQLite connected:", dbPath);
});

// ===== INIT + MIGRATE =====
db.serialize(() => {
    // tables
    db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT
    )
  `);

    db.run(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      text TEXT,
      done INTEGER DEFAULT 0
    )
  `);

    // ===== MIGRATION =====
    const jsonPath = path.join(__dirname, "../js/todos.json");

    db.get("SELECT COUNT(*) AS count FROM todos", (err, row) => {
        console.log("🔍 Todo count in DB =", row.count);

        if (row.count === 0) {
            console.log("📦 Migrating todos.json → SQLite");

            const data = JSON.parse(fs.readFileSync(jsonPath));

            const stmt = db.prepare(
                "INSERT INTO todos (user_id, text, done) VALUES (?, ?, ?)"
            );

            data.todos.forEach(todo => {
                stmt.run(data.user_id, todo.text, todo.done);
            });

            stmt.finalize(() => {
                console.log("✅ Migration completed");
            });
        } else {
            console.log("ℹ️ Todos table not empty → skip migration");
        }
    });
});

// ===== API =====
app.get("/todos/:userId", (req, res) => {
    db.all(
        "SELECT * FROM todos WHERE user_id = ?",
        [req.params.userId],
        (err, rows) => res.json(rows)
    );
});

app.post("/todos", (req, res) => {
    const { user_id, text } = req.body;
    db.run(
        "INSERT INTO todos (user_id, text) VALUES (?, ?)",
        [user_id, text],
        () => res.sendStatus(200)
    );
});

app.put("/todos/:id", (req, res) => {
    db.run(
        "UPDATE todos SET text = ? WHERE id = ?",
        [req.body.text, req.params.id],
        () => res.sendStatus(200)
    );
});

app.delete("/todos/:id", (req, res) => {
    db.run(
        "DELETE FROM todos WHERE id = ?",
        [req.params.id],
        () => res.sendStatus(200)
    );
});

// ===== USERS API =====

// get all users
app.get("/users", (req, res) => {
    db.all("SELECT * FROM users", (err, rows) => {
        res.json(rows);
    });
});

// create user
app.post("/users", (req, res) => {
    const { username } = req.body;
    db.run(
        "INSERT INTO users (username) VALUES (?)",
        [username],
        function () {
            res.json({ id: this.lastID, username });
        }
    );
});


app.listen(3000, () =>
    console.log("🚀 API running http://localhost:3000")
);
