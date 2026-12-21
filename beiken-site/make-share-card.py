from PIL import Image, ImageDraw, ImageFont
import math

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#050505")
d = ImageDraw.Draw(img)

# 紫色光晕背景
for i in range(420, 0, -6):
    a = int(18 * (1 - i / 420))
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((900 - i, 220 - i, 900 + i, 220 + i), fill=(102, 8, 116, a))
    img = Image.alpha_composite(img.convert("RGBA"), glow).convert("RGB")
d = ImageDraw.Draw(img)

MED = "/System/Library/Fonts/STHeiti Medium.ttc"
LIGHT = "/System/Library/Fonts/STHeiti Light.ttc"

def font(path, size):
    return ImageFont.truetype(path, size, index=0)

# 左侧文案
d.text((84, 78), "贝肯｜1v1 个性化目标导向科研陪跑", font=font(LIGHT, 32), fill="#d9a7ea")
d.text((80, 150), "让学习", font=font(MED, 104), fill="#ffffff")
d.text((80, 262), "有所结果", font=font(MED, 104), fill="#ffffff")
d.text((84, 408), "选题 · 数据 · 写作 · 投稿 · 返修", font=font(LIGHT, 30), fill="#b9b0c9")

# 底部数据胶囊
chip_font = font(MED, 28)
chips = [("100% SCI 成功发表率", 84), ("80+ 科研案例", 470)]
for text, x in chips:
    bbox = d.textbbox((0, 0), text, font=chip_font)
    tw = bbox[2] - bbox[0]
    d.rounded_rectangle((x, 492, x + tw + 48, 556), radius=32, fill="#2a0b36", outline="#8a2ea8", width=2)
    d.text((x + 24, 508), text, font=chip_font, fill="#f0d9ff")

# 右侧环形图
counts = [12, 8, 16, 12, 10, 15, 5, 3]
colors = ["#7c1ba3", "#9b3fc0", "#c07ad9", "#f0a202", "#e2c7ef", "#5a0c6e", "#d4ae2f", "#f1e8f7"]
total = sum(counts)
cx, cy, r = 900, 300, 165
start = -90.0
for c, col in zip(counts, colors):
    end = start + 360.0 * c / total
    d.pieslice((cx - r, cy - r, cx + r, cy + r), start, end, fill=col)
    start = end
# 中心圆
d.ellipse((cx - 96, cy - 96, cx + 96, cy + 96), fill="#0b0510")
big = font(MED, 62)
small = font(LIGHT, 26)
for text, fnt, y in [("80+", big, cy - 42), ("科研案例", small, cy + 32)]:
    bbox = d.textbbox((0, 0), text, font=fnt)
    tw = bbox[2] - bbox[0]
    d.text((cx - tw / 2, y), text, font=fnt, fill="#ffffff")

img.save("/Users/longaotian/Documents/deepseek-harness/default-workspace/beiken-site/share-card.png", optimize=True)
print("saved")
