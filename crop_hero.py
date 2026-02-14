
from PIL import Image
import os

INPUT_PATH = r"c:\Users\varri\Desktop\you\src\assets\backgrounds\bg_section_p2_0.webp"
OUTPUT_DIR = r"c:\Users\varri\Desktop\you\src\assets\backgrounds"
OUTPUT_FILENAME = "bg_hero_p2_0.webp"

if not os.path.exists(INPUT_PATH):
    print(f"Error: {INPUT_PATH} not found.")
    exit(1)

pil_image = Image.open(INPUT_PATH)
width, height = pil_image.size

# Calculate target dimensions for 16:9
target_ratio = 16/9
current_ratio = width / height

if current_ratio > target_ratio:
    # Too wide, crop width
    new_width = int(height * target_ratio)
    left = (width - new_width) // 2
    top = 0
    right = left + new_width
    bottom = height
else:
    # Too tall (Portrait), crop height
    new_height = int(width / target_ratio)
    left = 0
    top = (height - new_height) // 2  # Center crop
    right = width
    bottom = top + new_height

print(f"Cropping from {width}x{height} to {right-left}x{bottom-top} (16:9)...")

cropped_img = pil_image.crop((left, top, right, bottom))

# Resize to standard HD (1920x1080) if larger, for web performance?
# Or keep high res for 'Premium' feel (4K).
# Let's keep high res (width is 2160, so resulting image is > 1080p).

output_path = os.path.join(OUTPUT_DIR, OUTPUT_FILENAME)
cropped_img.save(output_path, "WEBP", quality=90)
print(f"Saved Hero version to {output_path}")
