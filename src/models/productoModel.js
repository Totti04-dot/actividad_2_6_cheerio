const mysql = require('mysql2/promise');

// Configuración de la conexión a la base de datos evaluacion2
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'TecnoHubDB' 
});

const productoModel = {
    // TAREA 1: SQL con COUNT, MIN, MAX y AVG 
    async obtenerStats() {
        const [rows] = await db.query(`
            SELECT 
                COUNT(*) as total_productos, 
                MIN(precio) as precio_minimo, 
                MAX(precio) as precio_maximo, 
                ROUND(AVG(precio), 2) as precio_promedio 
            FROM productos
        `);
        return rows[0];
    },

    // TAREA 3: Filtro por categoría 
    async buscarPorCategoria(categoria) {
        const [rows] = await db.query(
            'SELECT * FROM productos WHERE categoria = ? ORDER BY nombre', 
            [categoria]
        );
        return rows;
    }
};

module.exports = productoModel;