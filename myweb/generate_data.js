const fs = require('fs');

const navlist = {
    "navlist": [
        {
            "catagroy": "主食",
            "list": [
                {"name": "螺蛳粉", "cid": "1"},
                {"name": "面食", "cid": "2"},
                {"name": "饭食", "cid": "3"}
            ]
        },
        {
            "catagroy": "饮品",
            "list": [
                {"name": "奶茶", "cid": "4"},
                {"name": "果汁", "cid": "5"},
                {"name": "咖啡", "cid": "6"}
            ]
        },
        {
            "catagroy": "甜点",
            "list": [
                {"name": "蛋糕", "cid": "7"},
                {"name": "冰淇淋", "cid": "8"},
                {"name": "糕点", "cid": "9"}
            ]
        },
        {
            "catagroy": "小吃",
            "list": [
                {"name": "炸物", "cid": "10"},
                {"name": "烤物", "cid": "11"},
                {"name": "卤味", "cid": "12"}
            ]
        }
    ]
};

fs.writeFileSync("public/navlist.json", JSON.stringify(navlist, null, 4));

const goodslist = {"goodslist": []};
const cid_map = {
    "1": ["招牌螺蛳粉", "爆炒螺蛳粉", "干捞螺蛳粉", "炸蛋螺蛳粉"],
    "2": ["意大利面", "炸酱面", "牛肉面", "热干面"],
    "3": ["扬州炒饭", "排骨饭", "猪脚饭", "煲仔饭"],
    "4": ["珍珠奶茶", "波霸奶茶", "芋圆奶茶", "烤奶"],
    "5": ["西瓜汁", "橙汁", "苹果汁", "芒果汁"],
    "6": ["拿铁", "美式咖啡", "卡布奇诺", "摩卡"],
    "7": ["黑森林蛋糕", "拿破仑蛋糕", "慕斯蛋糕", "芝士蛋糕"],
    "8": ["香草冰淇淋", "草莓冰淇淋", "巧克力冰淇淋", "抹茶冰淇淋"],
    "9": ["马卡龙", "蛋黄酥", "泡芙", "华夫饼"],
    "10": ["炸鸡排", "炸薯条", "炸鸡块", "炸鲜奶"],
    "11": ["烤香肠", "烤面筋", "烤冷面", "烤羊肉串"],
    "12": ["鸭脖", "鸭翅", "鸭爪", "卤藕"]
};

const img_url = "https://img1.baidu.com/it/u=656164298,2539631885&fm=253&fmt=auto&app=120&f=JPEG?w=888&h=500";

let count = 1;
for (const [cid, names] of Object.entries(cid_map)) {
    for (const name of names) {
        goodslist["goodslist"].push({
            "id": `s${count.toString().padStart(3, '0')}`,
            "name": name,
            "img": img_url,
            "price": "30",
            "onlineprice": "25",
            "bigImg": img_url,
            "dis": `美味的${name}！`,
            "moreImg": [img_url, img_url, img_url],
            "cid": cid
        });
        count++;
    }
}

fs.writeFileSync("public/goodslist.json", JSON.stringify(goodslist, null, 4));

const swiperlist = {
    "swiperlist": [
        {"img": "https://m.360buyimg.com/babel/jfs/t1/377742/35/13432/152938/6940d2e4Ff811da8b/01534652899b4878.jpg.webp"},
        {"img": "https://h2.appsimg.com/a.appsimg.com/upload/brand/upcb/2023/07/30/135/ias_bd37294557414ff8b50527a6470b9561_1135x545_85.jpg"},
        {"img": "https://h2.appsimg.com/a.appsimg.com/upload/brand/upcb/bi001/2024/0108/63/ias_57cde3431960e581c3fe61393f74b3d0_1135x545_85.jpg"},
        {"img": "https://h2.appsimg.com/a.appsimg.com/upload/brand/upcb/bi001/2024/1016/98/ias_4713c14974e728357315934af868fd11_1135x545_85.jpg"},
        {"img": "https://m.360buyimg.com/babel/jfs/t1/377742/35/13432/152938/6940d2e4Ff811da8b/01534652899b4878.jpg.webp"}
    ]
};
fs.writeFileSync("public/swiperlist.json", JSON.stringify(swiperlist, null, 4));
