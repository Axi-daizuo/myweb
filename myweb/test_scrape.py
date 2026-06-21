import urllib.request
import urllib.parse
import re

def get_image(keyword):
    url = f"https://search.meishichina.com/search.php?q={urllib.parse.quote(keyword)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        matches = re.findall(r'<img[^>]+src="([^"]+)"', html)
        for img in matches:
            if 'i3.meishichina.com' in img or 's1.st.meishij.net' in img or 'recipe' in img:
                if img.startswith('//'):
                    img = 'https:' + img
                return img
        return matches[0] if matches else None
    except Exception as e:
        print(f"Error fetching {keyword}: {e}")
    return None

print(get_image("螺蛳粉"))
print(get_image("意大利面"))
