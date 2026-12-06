import os
import mysql.connector
import requests
from PIL import Image
from io import BytesIO

# Conectare la baza de date (parola se citeste din variabila de mediu DB_PASSWORD)
conn = mysql.connector.connect(
    host='localhost',
    port=3306,
    user=os.environ.get('DB_USERNAME', 'root'),
    password=os.environ['DB_PASSWORD'],
    database='carcompare_db'
)

cursor = conn.cursor()

# Selectam un numar limitat de URL-uri pentru optimizare
cursor.execute("SELECT image_urls FROM Car LIMIT 1000")
rows = cursor.fetchall()

widths = []
heights = []

# Procesam doar primele 5 imagini din fiecare set de URL-uri
max_images_per_car = 5

headers = {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                    "Referer": "https://www.autoevolution.com/"
                }

for row in rows:
    if row[0]:
        # if isinstance(row[0], str) and row[0].strip():
        image_urls = row[0].split(", ")[:max_images_per_car]  # Luam doar 5 imagini per mașină

        for url in image_urls:
            try:
                # Descarcare eficienta cu stream (evitam stocarea completa in memorie)
                response = requests.get(url, headers=headers, stream=True, timeout=5)
                response.raise_for_status()  # Arunca o exceptie pentru coduri 4xx/5xx

                if response.status_code == 200:
                    img = Image.open(BytesIO(response.content))  # Deschidem imaginea
                    width, height = img.size
                    widths.append(width)
                    heights.append(height)
            except Exception as e:
                print(f"Eroare la {url}: {e}")

# Calculam media doar daca avem date
if widths and heights:
    avg_width = sum(widths) / len(widths)
    avg_height = sum(heights) / len(heights)
    print(f"Media width: {avg_width:.2f}px")
    print(f"Media height: {avg_height:.2f}px")
else:
    print("Nu au fost gasite imagini valide.")

# Inchidem conexiunea la BD
cursor.close()
conn.close()
