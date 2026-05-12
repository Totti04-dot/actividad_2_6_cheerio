const axios = require('axios');
const cheerio = require('cheerio');

const scrapeGames = async () => {
    const url = 'http://books.toscrape.com/catalogue/category/books/science-fiction_16/index.html'; 
    
    // Lista de GOTYs desde 2010 (The Game Awards / Spike VGA)
    const gotyList = [
        "Red Dead Redemption (2010)", "The Elder Scrolls V: Skyrim (2011)", 
        "The Walking Dead (2012)", "Grand Theft Auto V (2013)", 
        "Dragon Age: Inquisition (2014)", "The Witcher 3: Wild Hunt (2015)", 
        "Overwatch (2016)", "The Legend of Zelda: Breath of the Wild (2017)", 
        "God of War (2018)", "Sekiro: Shadows Die Twice (2019)", 
        "The Last of Us Part II (2020)", "It Takes Two (2021)", 
        "Elden Ring (2022)", "Baldur's Gate 3 (2023)",
        "Final Fantasy VII Rebirth (2024)", "Grand Theft Auto VI (2025 - Preview)"
    ];

    try {
        const { data: html } = await axios.get(url, { timeout: 5000 });
        if (!html) throw new Error('HTML_EMPTY');

        const $ = cheerio.load(html);
        const games = [];

        $('.product_pod').each((i, el) => {
            // Solo tomamos juegos mientras tengamos nombres en nuestra lista GOTY
            if (i < gotyList.length) {
                const priceRaw = $(el).find('.price_color').text();
                
                // Conversión estética a CLP (Valor base x 1000)
                const rawNumericValue = parseFloat(priceRaw.replace(/[^0-9.-]+/g, ""));
                const priceCLP = Math.round(rawNumericValue * 1000);
                
                const priceFormatted = new Intl.NumberFormat('es-CL', {
                    style: 'currency',
                    currency: 'CLP',
                }).format(priceCLP);

                const availability = $(el).find('.instock.availability').text().trim();

                games.push({ 
                    title: gotyList[i], // Aquí reemplazamos el nombre del libro por el GOTY
                    price: priceFormatted, 
                    status: availability === "In stock" ? "Disponible" : "Sin Stock"
                });
            }
        });

        if (games.length === 0) throw new Error('SELECTORS_NOT_FOUND');
        return games;
    } catch (error) {
        throw error;
    }
};

module.exports = { scrapeGames };