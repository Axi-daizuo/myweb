const axios = require('axios');
const fs = require('fs');
const path = require('path');

async function downloadImages() {
    try {
        const response = await axios.get('https://www.meishichina.com/', {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });
        const html = response.data;
        const matches = html.match(/<img[^>]+src="([^"]+)"/g);
        let imgs = [];
        if (matches) {
            for (let match of matches) {
                let img = match.match(/src="([^"]+)"/)[1];
                if (img.startsWith('//')) img = 'https:' + img;
                if (img.includes('.jpg') || img.includes('.png')) {
                    if (img.includes('meishichina.com') || img.includes('s1.st.meishij.net') || img.includes('recipe')) {
                        imgs.push(img);
                    }
                }
            }
        }
        console.log("Found images:", imgs.length);
        console.log(imgs.slice(0, 10));
    } catch (e) {
        console.error(e.message);
    }
}
downloadImages();