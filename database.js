const sqlite3 = require('sqlite3').verbose();
const dbName = 'inventory.db';

const db = new sqlite3.Database(dbName, (err) => {
    if (err) {
        console.error('Gagal mengkoneksikan database:', err.message);
    } else {
        console.log('Terhubung ke database SQLite.');
        db.run(`CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price INTEGER NOT NULL,
            stock INTEGER NOT NULL,
            category TEXT NOT NULL
        )`, (err) => {
            if (err) {
                console.error('Gagal membuat tabel:', err.message);
            } else {
                console.log('Tabel "products" siap digunakan.');
            }
        });
    }
});

module.exports = db;