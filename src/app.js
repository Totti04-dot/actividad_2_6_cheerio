const express = require('express');
const scrapeRoutes = require('./routes/scrapeRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Rutas base
app.use('/api', scrapeRoutes);

app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
    console.log(` Prueba el scraper en: http://localhost:${PORT}/api/scrape`);
});