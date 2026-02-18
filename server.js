const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    next();
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log('\n╔════════════════════════════════╗');
    console.log('║  🏥 JISCare Portal RUNNING!  ║');
    console.log('╠════════════════════════════════╣');
    console.log(`║  🌐 http://localhost:${PORT}      ║`);
    console.log('╠════════════════════════════════╣');
    console.log('║  Press CTRL+C to stop         ║');
    console.log('╚════════════════════════════════╝\n');
});
