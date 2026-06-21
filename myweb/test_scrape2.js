const https = require('https');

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
        const html = await getHTML(`https://www.meishichina.com/`);
        const matches = html.match(/<img[^>]+src="([^"]+)"/g);
        if (matches) {
            let imgs = [];
            for (let match of matches) {
                let img = match.match(/src="([^"]+)"/)[1];
                if (img.startsWith('//')) img = 'https:' + img;
                if (img.includes('.jpg') || img.includes('.png')) {
                    imgs.push(img);
                }
            }
            console.log(imgs.slice(0, 10));
        }
    } catch (e) {
        console.error(e);
    }
}
testScrape();