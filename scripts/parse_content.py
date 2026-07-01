import re
import json

content_path = r"C:\Users\bouda\.gemini\antigravity-cli\brain\8c51b708-4012-4f85-9433-73c7fe057543\.system_generated\steps\159\content.md"

with open(content_path, "r", encoding="utf-8", errors="ignore") as f:
    text = f.read()

# Extract media URLs
urls = set(re.findall(r'https://[^\s"\'<>()]+', text))
media_urls = [u for u in urls if any(ext in u.lower() for ext in ['.png', '.jpg', '.jpeg', '.webp', '.svg', '.mp4', '.webm', '.woff2'])]

print(f"Found {len(media_urls)} media/font URLs:")
for u in sorted(media_urls)[:30]:
    print(" -", u)

# Extract sections by matching tags or headings
headings = re.findall(r'<(h[1-6]|section|header|footer)[^>]*>(.*?)</\1>', text, re.DOTALL | re.IGNORECASE)
print(f"\nFound {len(headings)} sections/headings:")
for tag, content in headings[:30]:
    # clean up html tags inside content
    clean_txt = re.sub(r'<[^>]+>', ' ', content)
    clean_txt = re.sub(r'\s+', ' ', clean_txt).strip()
    if clean_txt:
        print(f"[{tag.upper()}] {clean_txt[:100]}")
