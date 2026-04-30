import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbPath = path.join(process.cwd(), "db", "Dudedice.db");

// ensure db folder exists
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

// open database
const db = new Database(dbPath);

// enable foreign keys
db.pragma("foreign_keys = ON");

console.log("✅ SQLite connected:", dbPath);

export default db;
