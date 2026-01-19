const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Banco SQLite
const db = new sqlite3.Database("./iot.db");

// Cria tabela
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS readings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      device_id TEXT NOT NULL,
      metric TEXT NOT NULL,
      value REAL NOT NULL,
      created_at TEXT NOT NULL
    )
  `);
});

// Health check
app.get("/health", (req, res) => {
  res.json({ ok: true, message: "API online" });
});

// Receber dados do ESP32
app.post("/api/readings", (req, res) => {
  const body = req.body || {};
  const { device_id, metric, value, created_at } = body;

  if (!device_id || !metric || typeof value !== "number") {
    return res.status(400).json({ ok: false, error: "device_id, metric e value são obrigatórios" });
  }

  const timestamp = created_at || new Date().toISOString();

  db.run(
    "INSERT INTO readings (device_id, metric, value, created_at) VALUES (?, ?, ?, ?)",
    [device_id, metric, value, timestamp],
    function (err) {
      if (err) return res.status(500).json({ ok: false, error: err.message });
      res.json({ ok: true, id: this.lastID });
    }
  );
});
// Buscar últimas leituras
app.get("/api/readings/latest", (req, res) => {
  const limit = Number(req.query.limit || 50);

  db.all(
    "SELECT * FROM readings ORDER BY id DESC LIMIT ?",
    [limit],
    (err, rows) => {
      if (err) return res.status(500).json({ ok: false, error: err.message });
      res.json({ ok: true, data: rows });
    }
  );
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
