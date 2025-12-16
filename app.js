const express = require('express');
const db = require('./db');
const logging = require('./middleware/logging');
const validasiBuku = require('./middleware/validasiBuku');
const auth = require('./middleware/auth');
const responseTime = require('./middleware/responseTime');
const timeRestriction = require('./middleware/timeRestriction');
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logging);
app.use(responseTime);
app.use(timeRestriction);


app.get('/buku', (req, res) => {
    db.query('SELECT * FROM buku', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.get('/buku/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM buku WHERE id = ?', [id], (err, result) => {
        if (err) throw err;
        if (result.length === 0) {
            return res.status(404).json({ message: 'Buku tidak ditemukan' });
        }
        res.json(result[0]);
    });
});

app.post('/buku', validasiBuku, (req, res) => {
    const { judul, penulis, tahun } = req.body;

    db.query(
        'INSERT INTO buku (judul, penulis, tahun) VALUES (?, ?, ?)',
        [judul, penulis, tahun || null],
        (err, result) => {
            if (err) throw err;
            res.json({
                success: true,
                message: 'Buku ditambahkan!',
                id: result.insertId
            });
        }
    );
});

app.put('/buku/:id', validasiBuku, (req, res) => {
    const { judul, penulis, tahun } = req.body;
    const id = req.params.id;
    
    db.query(
        'UPDATE buku SET judul=?, penulis=?, tahun=? WHERE id=?',
        [judul, penulis, tahun, id],
        (err) => {
            if (err) throw err;
            res.json({
                success: true,
                message: `Buku ID ${id} berhasil diupdate`
            });
        }
    );
});

app.delete('/buku/:id', auth, (req, res) => {
    const id = req.params.id;
    
    db.query('DELETE FROM buku WHERE id=?', [id], (err) => {
        if (err) throw err;
        res.json({
            success: true,
            message: `Buku ID ${id} berhasil dihapus (terproteksi auth)`
        });
    });
});

app.get('/info', (req, res) => {
    const now = new Date();
    res.json({
        api: 'Perpustakaan API',
        version: '2.0.0',
        features: [
            'CRUD Books',
            'Logging Middleware',
            'Validation Middleware',
            'Auth Middleware (DELETE only)',
            'Response Time Middleware',
            'Time Restriction (08:00-18:00)'
        ],
        serverTime: now.toLocaleTimeString('id-ID'),
        status: (now.getHours() >= 8 && now.getHours() < 18) ? '🟢 Active' : '🔴 Outside Working Hours'
    });
});


const startServer = (port) => {
    app.listen(port, () => {
        const now = new Date();
        const currentHour = now.getHours();
        
        console.log('='.repeat(50));
        console.log('📚 PERPUSTAKAAN API - COMPLETE MIDDLEWARE');
        console.log('='.repeat(50));
        console.log(`📍 Server: http://localhost:${port}`);
        console.log(`🕒 Server Time: ${now.toLocaleTimeString('id-ID')}`);
        console.log(`⏰ API Access: ${currentHour >= 8 && currentHour < 18 ? '🟢 ACTIVE (08:00-18:00)' : '🔴 CLOSED'}`);
        console.log('='.repeat(50));
    }).on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.log(`⚠️  Port ${port} sedang digunakan, mencoba port ${port + 1}...`);
            startServer(port + 1);
        } else {
            console.error('Server error:', err);
        }
    });
};

startServer(4000); 