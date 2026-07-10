import requests
import os
import time

OUTPUT_DIR = r"public\assets\images"
os.makedirs(OUTPUT_DIR, exist_ok=True)

HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}

imagens = [
    # JUTSUS
    ("https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Naruto_shippuden.png/200px-Naruto_shippuden.png", "jutsu-rasengan.png"),

    # ALDEIAS — usando Wikipedia
    ("https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Flag_of_Japan.svg/200px-Flag_of_Japan.svg.png", "aldeia-konoha.png"),
]

# ============================================================
# TENTA BAIXAR DA API DO WIKIMEDIA
# ============================================================

def wikimedia_search(query):
    url = "https://en.wikipedia.org/w/api.php"
    params = {
        "action": "query",
        "titles": query,
        "prop": "pageimages",
        "pithumbsize": 300,
        "format": "json"
    }
    try:
        r = requests.get(url, params=params, headers=HEADERS, timeout=10)
        data = r.json()
        pages = data.get("query", {}).get("pages", {})
        for page in pages.values():
            thumb = page.get("thumbnail", {}).get("source")
            if thumb:
                return thumb
    except:
        pass
    return None

buscas = [
    # CLÃS
    ("Uchiha_clan",          "cla-uchiha.jpg"),
    ("Uzumaki_clan",         "cla-uzumaki.jpg"),
    ("Hyuga_clan",           "cla-hyuga.jpg"),
    ("Nara_clan",            "cla-nara.jpg"),
    # JUTSUS
    ("Rasengan",             "jutsu-rasengan.jpg"),
    ("Chidori",              "jutsu-chidori.jpg"),
    ("Sharingan",            "jutsu-sharingan.jpg"),
    ("Byakugan",             "jutsu-byakugan.jpg"),
    ("Shadow_Clone_Jutsu",   "jutsu-kage-bunshin.jpg"),
    ("Amaterasu_(Naruto)",   "jutsu-amaterasu.jpg"),
    ("Susanoo_(Naruto)",     "jutsu-susanoo.jpg"),
    ("Impure_World_Reincarnation", "jutsu-edo-tensei.jpg"),
    # ALDEIAS
    ("Konohagakure",         "aldeia-konoha.jpg"),
    ("Sunagakure",           "aldeia-suna.jpg"),
    ("Kirigakure",           "aldeia-kiri.jpg"),
    ("Kumogakure",           "aldeia-kumo.jpg"),
    ("Iwagakure",            "aldeia-iwa.jpg"),
]

ok = 0
fail = 0

print(f"\nBaixando {len(buscas)} imagens via Wikipedia API...\n")
print("=" * 50)

for titulo, filename in buscas:
    print(f"[{ok+fail+1}/{len(buscas)}] {filename}...", end=" ", flush=True)
    img_url = wikimedia_search(titulo)
    if img_url:
        try:
            r = requests.get(img_url, headers=HEADERS, timeout=15)
            if r.status_code == 200:
                path = os.path.join(OUTPUT_DIR, filename)
                with open(path, "wb") as f:
                    f.write(r.content)
                print(f"OK ({len(r.content)//1024}kb)")
                ok += 1
            else:
                print(f"FALHOU (status {r.status_code})")
                fail += 1
        except Exception as e:
            print(f"FALHOU ({e})")
            fail += 1
    else:
        print("FALHOU (sem imagem)")
        fail += 1
    time.sleep(0.3)

print(f"\nConcluído: {ok} OK, {fail} falhas")
print(f"Pasta: {os.path.abspath(OUTPUT_DIR)}")
