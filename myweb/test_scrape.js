const https = require('https');
const fs = require('fs');
const path = require('path');

function getHTML(url) {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(data));
        }).on('error', reject);
    });
}

async function testScrape() {
    try {
        const keyword = encodeURIComponent('螺蛳粉');
        const html = await getHTML(`https://search.meishichina.com/search.php?q=${keyword}`);
        const matches = html.match(/<img[^>]+src="([^"]+)"/g);
        if (matches) {
            for (let match of matches) {
                let img = match.match(/src="([^"]+)"/)[1];
                if (img.includes('meishichina.com') || img.includes('recipe')) {
                    if (img.startsWith('//')) img = 'https:' + img;
                    console.log(img);
                    return;
                }
            }
        }
        console.log("No specific image found, first match: ", matches[0]);
    } catch (e) {
        console.error(e);
    }
}
testScrape();
