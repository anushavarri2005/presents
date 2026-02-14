
from PIL import Image, ImageEnhance
import os

INPUT_BG = r"c:\Users\varri\Desktop\you\src\assets\bouquet_bg.jpg"
INPUT_FG = r"c:\Users\varri\Desktop\you\src\assets\resin_heart.jpg"
OUTPUT_DIR = r"c:\Users\varri\Desktop\you\src\assets\backgrounds"

if not os.path.exists(OUTPUT_DIR):
    os.makedirs(OUTPUT_DIR)

# 1. Process Background (The Bouquet)
# Goal: Make it a good dark background
print("Processing Background Image...")
try:
    bg = Image.open(INPUT_BG)
    if bg.mode != "RGB":
        bg = bg.convert("RGB")
        
    width, height = bg.size
    
    # Resize to HD if too huge (keep aspect ratio)
    target_width = 1920
    if width > target_width:
        ratio = target_width / width
        new_height = int(height * ratio)
        bg = bg.resize((target_width, new_height), Image.Resampling.LANCZOS)
    
    # Darken significantly for text readability
    enhancer = ImageEnhance.Brightness(bg)
    bg = enhancer.enhance(0.4) # 40% brightness
    
    # Decrease contrast slightly to make it less distracting
    enhancer = ImageEnhance.Contrast(bg)
    bg = enhancer.enhance(0.9)
    
    # Blur? No, let's keep details but dark. User might want to see the "Sorry" note? 
    # Actually, if it's a background, the note might not be readable. 
    # But let's assume they want the VIBE.
    
    bg_out = os.path.join(OUTPUT_DIR, "custom_bg_bouquet.webp")
    bg.save(bg_out, "WEBP", quality=85)
    print(f"Saved background to {bg_out}")

except Exception as e:
    print(f"Error processing BG: {e}")

# 2. Process Floating Image (The Resin Heart)
# Goal: Make it a clean square-ish product image
print("Processing Floating Image...")
try:
    fg = Image.open(INPUT_FG)
    if fg.mode != "RGB":
        fg = fg.convert("RGB")
        
    width, height = fg.size
    
    # Crop to square (center)
    min_dim = min(width, height)
    left = (width - min_dim) // 2
    top = (height - min_dim) // 2
    right = left + min_dim
    bottom = top + min_dim
    
    fg = fg.crop((left, top, right, bottom))
    
    # Resize to a reasonable size for floating element (e.g. 800x800)
    fg = fg.resize((800, 800), Image.Resampling.LANCZOS)
    
    # Enhance slightly
    enhancer = ImageEnhance.Sharpness(fg)
    fg = enhancer.enhance(1.2)
    enhancer = ImageEnhance.Contrast(fg)
    fg = enhancer.enhance(1.1)
    
    fg_out = os.path.join(OUTPUT_DIR, "custom_float_resin.webp")
    fg.save(fg_out, "WEBP", quality=90)
    print(f"Saved floating image to {fg_out}")

except Exception as e:
    print(f"Error processing FG: {e}")
