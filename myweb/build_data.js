const axios = require('axios');
const fs = require('fs');
const path = require('path');
const https = require('https');

const imgDir = path.join(__dirname, 'public', 'images');
if (!fs.existsSync(imgDir)) {
    fs.mkdirSync(imgDir, { recursive: true });
}

async function downloadImage(url, filename) {
    const filepath = path.join(imgDir, filename);
    const writer = fs.createWriteStream(filepath);
    
    // remove OSS style to get larger image if possible
    const cleanUrl = url.split('?')[0];
    
    const options = {
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
            'Referer': 'https://home.meishichina.com/'
        }
    };
    
    return new Promise((resolve, reject) => {
        https.get(cleanUrl, options, (response) => {
            if (response.statusCode === 200) {
                response.pipe(writer);
                writer.on('finish', () => resolve(`images/${filename}`));
                writer.on('error', reject);
            } else {
                // fallback to original url
                https.get(url, options, (res2) => {
                    res2.pipe(writer);
                    writer.on('finish', () => resolve(`images/${filename}`));
                    writer.on('error', reject);
                }).on('error', reject);
            }
        }).on('error', reject);
    });
}

async function scrapeAndBuild() {
    console.log("Fetching recipes from meishichina...");
    let recipes = [];
    let page = 1;
    
    while (recipes.length < 50 && page <= 5) {
        try {
            const url = page === 1 ? 
                'https://home.meishichina.com/show-top-type-recipe.html' : 
                `https://home.meishichina.com/show-top-type-recipe-page-${page}.html`;
                
            const response = await axios.get(url, {
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
            });
            
            const matches = [...response.data.matchAll(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]+)"/g)];
            for (let m of matches) {
                let img = m[1];
                if (img.includes('blank.gif')) {
                    const dataSrcMatch = m[0].match(/data-src="([^"]+)"/);
                    if (dataSrcMatch) img = dataSrcMatch[1];
                }
                if (img.startsWith('//')) img = 'https:' + img;
                if (!recipes.find(r => r.name === m[2])) {
                    recipes.push({ name: m[2], img });
                }
            }
            page++;
        } catch (e) {
            console.error("Error fetching page", page, e.message);
            break;
        }
    }

    console.log(`Found ${recipes.length} unique recipes. Downloading images...`);

    const categories = [
        { id: "1", name: "家常菜" }, { id: "2", name: "凉菜" }, { id: "3", name: "汤羹" },
        { id: "4", name: "主食" }, { id: "5", name: "小吃" }, { id: "6", name: "西餐" },
        { id: "7", name: "烘焙" }, { id: "8", name: "饮品" }, { id: "9", name: "零食" },
        { id: "10", name: "海鲜" }, { id: "11", name: "素菜" }, { id: "12", name: "肉类" }
    ];

    // Rebuild navlist
    const navlist = {
        navlist: [
            {
                catagroy: "中式菜肴",
                list: [ {name: "家常菜", cid: "1"}, {name: "凉菜", cid: "2"}, {name: "素菜", cid: "11"}, {name: "肉类", cid: "12"} ]
            },
            {
                catagroy: "特色小吃",
                list: [ {name: "主食", cid: "4"}, {name: "小吃", cid: "5"}, {name: "海鲜", cid: "10"} ]
            },
            {
                catagroy: "西餐烘焙",
                list: [ {name: "西餐", cid: "6"}, {name: "烘焙", cid: "7"}, {name: "零食", cid: "9"} ]
            },
            {
                catagroy: "汤羹饮品",
                list: [ {name: "汤羹", cid: "3"}, {name: "饮品", cid: "8"} ]
            }
        ]
    };
    fs.writeFileSync(path.join(__dirname, 'public', 'navlist.json'), JSON.stringify(navlist, null, 4));

    // Build goodslist
    const goodslist = { goodslist: [] };
    let swiperlist = { swiperlist: [] };
    
    for (let i = 0; i < Math.min(48, recipes.length); i++) {
        const recipe = recipes[i];
        const cid = categories[i % 12].id;
        const filename = `recipe_${i+1}.jpg`;
        
        try {
            console.log(`Downloading ${filename} for ${recipe.name}...`);
            const localImgPath = await downloadImage(recipe.img, filename);
            
            goodslist.goodslist.push({
                id: `s${(i+1).toString().padStart(3, '0')}`,
                name: recipe.name,
                img: localImgPath,
                price: (Math.floor(Math.random() * 50) + 20).toString(),
                onlineprice: (Math.floor(Math.random() * 40) + 10).toString(),
                bigImg: localImgPath,
                dis: `精选【${recipe.name}】，来自美食天下的美味推荐！`,
                moreImg: [localImgPath, localImgPath],
                cid: cid
            });

            if (i < 5) {
                swiperlist.swiperlist.push({ img: localImgPath });
            }
        } catch (e) {
            console.error(`Failed to download ${recipe.name}:`, e.message);
        }
    }

    fs.writeFileSync(path.join(__dirname, 'public', 'goodslist.json'), JSON.stringify(goodslist, null, 4));
    fs.writeFileSync(path.join(__dirname, 'public', 'swiperlist.json'), JSON.stringify(swiperlist, null, 4));
    console.log("Data generation complete!");
}

scrapeAndBuild();