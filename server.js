'use strict';
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const nm = (...p) => path.join(__dirname, 'node_modules', ...p);

// Pustaka dilayani dari node_modules, jadi aplikasi bisa jalan tanpa internet.
app.get('/vendor/exceljs.min.js', (req, res) => res.sendFile(nm('exceljs', 'dist', 'exceljs.min.js')));
app.get('/vendor/jspdf.umd.min.js', (req, res) => res.sendFile(nm('jspdf', 'dist', 'jspdf.umd.min.js')));
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, HOST, () => {
  console.log(`Jadwal Jaga berjalan di http://${HOST}:${PORT}  (Ctrl+C untuk berhenti)`);
}).on('error', err => {
  console.error(err.code === 'EADDRINUSE'
    ? `Port ${PORT} sedang dipakai. Coba: PORT=3001 npm start`
    : err);
  process.exit(1);
});
