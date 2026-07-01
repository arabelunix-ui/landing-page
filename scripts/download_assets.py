import urllib.request
import re
import os
import json
import urllib.parse

content_path = r"C:\Users\bouda\.gemini\antigravity-cli\brain\8c51b708-4012-4f85-9433-73c7fe057543\.system_generated\steps\159\content.md"

with open(content_path, "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

urls = set(re.findall(r'https://[^\s"\'<>()]+', text))
media_urls = [u for u in urls if any(ext in u.lower() for ext in ['.png', '.jpg', '.jpeg', '.webp', '.svg'])]

os.makedirs("public/images/logos", exist_ok=True)
os.makedirs("public/images/content", exist_ok=True)
os.makedirs("docs/research", exist_ok=True)

url_map = {}

for u in media_urls:
    if "filters:format" in u:
        continue
    clean_u = u.split("?")[0]
    filename = os.path.basename(urllib.parse.urlsplit(clean_u).path)
    if not filename:
        continue
    if "svg" in filename or "logo" in filename or "-w." in filename or "b-w" in filename:
        target_path = os.path.join("public/images/logos", filename)
        web_path = "/images/logos/" + filename
    else:
        target_path = os.path.join("public/images/content", filename)
        web_path = "/images/content/" + filename
    
    url_map[u] = web_path
    if not os.path.exists(target_path):
        try:
            req = urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=10) as response, open(target_path, 'wb') as out_file:
                out_file.write(response.read())
            print(f"Downloaded: {filename}")
        except Exception as e:
            print(f"Failed {filename}: {e}")

with open("docs/research/asset-map.json", "w", encoding="utf-8") as f:
    json.dump(url_map, f, indent=2)

print(f"Saved {len(url_map)} mappings to docs/research/asset-map.json")
