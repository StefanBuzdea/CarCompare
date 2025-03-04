from PIL import Image
import requests
from io import BytesIO

image_urls = [
    "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_1.jpg",
    "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_2.jpg",
    "https://s1.cdn.autoevolution.com/images/gallery/ac-428-convertible-1966-7054_3.jpg"
]

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

for url in image_urls:
    try:
        response = requests.get(url, headers=headers, stream=True, timeout=5)
        if response.status_code == 200:
            img = Image.open(BytesIO(response.content))
            print(f"Imagine OK: {url} | Dimensiuni: {img.size}")
        else:
            print(f"Imagine inaccesibilă: {url}")
    except Exception as e:
        print(f"Eroare la {url}: {e}")
