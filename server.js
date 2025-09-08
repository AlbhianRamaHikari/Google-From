const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const os = require('os');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.post('/submit', (req, res) => {
    const { Warna, Olahraga, Makanan } = req.body;
    const row = `"${Warna}","${Olahraga}","${Makanan}"\n`;

    fs.appendFile('hasil.csv', row, (err) => {
        if (err) {
            console.error('❌ Gagal simpan:', err);
            return res.status(500).send('Gagal menyimpan data.');
        }
        console.log('✅ Data ditambahkan:', row.trim());
        res.send('Data berhasil disimpan ke hasil.csv!');
    });
});

const ip = Object.values(os.networkInterfaces())
  .flat()
  .find(i => i.family === 'IPv4' && !i.internal)?.address || 'localhost';

app.listen(3000, '0.0.0.0', () => {
    console.log(`🚀 Server aktif!`);
    console.log(`📱 Akses dari HP/laptop lain: http://${ip}:3000`);
    console.log(`💻 Akses dari laptop ini: http://localhost:3000`);
});