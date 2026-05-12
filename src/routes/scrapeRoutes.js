const express = require('express');
const router = express.Router();
const scrapeController = require('../controllers/scrapeController');

// Ruta principal de Scraping
router.get('/scrape', scrapeController.getGamesData);

// RUTAS PARTE B 
router.get('/catalogo/stats', scrapeController.verStats);      // Tarea 1
router.get('/catalogo/buscar', scrapeController.buscarProductos); // Tarea 3

module.exports = router;