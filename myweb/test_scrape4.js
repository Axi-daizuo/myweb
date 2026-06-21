const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function scrape() {
    try {
        const response = await axios.get('https://home.meishichina.com/show-top-type-recipe.html', {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
        });
        const html = response.data;
        const matches = [...html.matchAll(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]+)"/g)];
        let results = [];
        for (let m of matches) {
            let img = m[1];
            if (img.includes('blank.gif')) {
                // sometimes they use data-src for lazy loading
                const dataSrcMatch = m[0].match(/data-src="([^"]+)"/);
                if (dataSrcMatch) img = dataSrcMatch[1];
            }
            if (img.startsWith('//')) img = 'https:' + img;
            results.push({ name: m[2], img });
        }
        console.log(JSON.stringify(results.slice(0, 20), null, 2));
    } catch (e) {
        console.error(e.message);
    }
}
scrape();