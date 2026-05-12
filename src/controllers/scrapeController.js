const scrapeService = require('../services/scrapeService');
const productoModel = require('../models/productoModel');

// TAREA 2: Validación de selectores 
const getGamesData = async (req, res) => {
    try {
        const games = await scrapeService.scrapeGames();
        
        // Validación obligatoria: si no hay productos, error 400 
        if (!games || games.length === 0) {
            return res.status(400).send(`
                <h1 style="color:#e94560;">Error 400</h1>
                <p>No se encontraron elementos .product_pod en el HTML</p>
            `);
        }

        // Vista de los GOTY (Parte A)
        let html = `<body style="background:#0d1117; color:white; font-family:sans-serif; padding:20px;">`;
        html += `<h1 style="color:#58a6ff;"> Panel de Control - GOTY</h1><div style="display:grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap:20px;">`;
        games.forEach(g => {
            html += `<div style="background:#161b22; border:1px solid #30363d; padding:15px; border-radius:10px;">
                        <h3 style="color:#f0f6fc;">${g.title}</h3>
                        <p style="color:#39d353; font-size:1.2rem; font-weight:bold;">${g.price}</p>
                        <span style="font-size:0.8rem; border:1px solid #39d353; padding:2px 8px; border-radius:10px;">${g.status}</span>
                     </div>`;
        });
        html += `</div></body>`;
        res.status(200).send(html);

    } catch (error) {
        res.status(500).send(`<h1>Error 500</h1><p>${error.message}</p>`);
    }
};

// TAREA 1: Ver Estadísticas 
const verStats = async (req, res) => {
    try {
        const stats = await productoModel.obtenerStats();
        res.json({ ok: true, stats }); // Respuesta JSON esperada [cite: 9]
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

// TAREA 3: Buscar Productos por Categoría 
const buscarProductos = async (req, res) => {
    const { categoria } = req.query; 
    
    if (!categoria) {
        return res.status(400).json({ 
            ok: false, 
            error: "Debes indicar una categoria. Ejemplo: /buscar?categoria=Lacteos" 
        }); // Error esperado [cite: 13]
    }

    try {
        const productos = await productoModel.buscarPorCategoria(categoria);
        res.json({ ok: true, categoria, total: productos.length, productos }); // Respuesta esperada [cite: 13]
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
};

module.exports = { getGamesData, verStats, buscarProductos };