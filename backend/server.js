import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json());

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.get("/api/visits", async (_req, res) => {
  await pool.query(
    "CREATE TABLE IF NOT EXISTS visits (id SERIAL PRIMARY KEY, at TIMESTAMPTZ DEFAULT now())"
  );
  await pool.query("INSERT INTO visits DEFAULT VALUES");
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM visits");
  res.json(rows[0]);
});

app.listen(process.env.PORT || 3000, "0.0.0.0");