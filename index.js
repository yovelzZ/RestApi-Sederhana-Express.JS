const express = require('express');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// 1. GET /api/products 
app.get('/api/products', (req, res) => {
    const sql = "SELECT * FROM products";
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({
            message: "Berhasil mengambil semua produk",
            data: rows
        });
    });
});

// 2. POST /api/products 
app.post('/api/products', (req, res) => {
    const { name, price, stock, category } = req.body;

    // Validasi input sederhana
    if (!name || !price || !stock || !category) {
        return res.status(400).json({ error: "Semua field (name, price, stock, category) wajib diisi!" });
    }

    const sql = `INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)`;
    const params = [name, price, stock, category];

    db.run(sql, params, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.status(201).json({
            message: "Produk berhasil ditambahkan",
            data: {
                id: this.lastID,
                name,
                price,
                stock,
                category
            }
        });
    });
});

// 3. PUT /api/products/:id :
app.put('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const { price, stock } = req.body;

    if (price === undefined || stock === undefined) {
        return res.status(400).json({ error: "Field price dan stock wajib disertakan untuk update!" });
    }

    const sql = `UPDATE products SET price = ?, stock = ? WHERE id = ?`;
    const params = [price, stock, id];

    db.run(sql, params, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: `Produk dengan ID ${id} tidak ditemukan` });
        }
        res.json({
            message: `Produk dengan ID ${id} berhasil diperbarui`,
            updatedData: { price, stock }
        });
    });
});

// 4. DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
    const { id } = req.params;
    const sql = `DELETE FROM products WHERE id = ?`;

    db.run(sql, id, function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: `Produk dengan ID ${id} tidak ditemukan` });
        }
        res.json({
            message: `Produk dengan ID ${id} berhasil dihapus`
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});