import fitz
from PIL import Image, ImageEnhance, ImageOps
import io
import os

PDF_PATH = r"C:\Users\varri\Downloads\youvi.pdf"
OUTPUT_DIR = r"c:\Users\varri\Desktop\you\src\assets\backgrounds"
REPORT_FILE = r"c:\Users\varri\Desktop\you\background_assets_report.md"

if not os.path.exists(OUTPUT_DIR):
    os.makedirs(OUTPUT_DIR)

print(f"Opening PDF: {PDF_PATH}")
try:
    doc = fitz.open(PDF_PATH)
except Exception as e:
    print(f"Error opening PDF: {e}")
    exit(1)

extracted = []

print(f"Processing {len(doc)} pages...")

for i, page in enumerate(doc):
    images = page.get_images(full=True)
    if not images:
        continue
        
    print(f"Page {i+1}: Found {len(images)} images.")
    
    for img_index, img in enumerate(images):
        xref = img[0]
        try:
            base_image = doc.extract_image(xref)
            image_bytes = base_image["image"]
            
            pil_image = Image.open(io.BytesIO(image_bytes))
        except Exception as e:
            print(f"Skipping corrupt image {xref}: {e}")
            continue
            
        width, height = pil_image.size
        
        # Filter logic: Ignore small icons/logos (< 50KB or < 800px)
        # Check area
        if (width * height) < (600 * 600):
            print(f"Skipping small image ({width}x{height})")
            continue

        print(f"  - extracting Image {img_index} ({width}x{height})")
        
        # Determine Usage based on Aspect Ratio
        aspect_ratio = width / height
        usage_suggestion = "SECTION"
        if aspect_ratio >= 1.6:
            usage_suggestion = "HERO"
        elif aspect_ratio <= 0.8:
            usage_suggestion = "MOBILE"
        
        # 1. Convert to RGB (standardize)
        if pil_image.mode != "RGB":
            pil_image = pil_image.convert("RGB")
             
        # 2. Upscale (Target 1920 width)
        TARGET_WIDTH = 1920
        new_width = width
        new_height = height
        
        if width < TARGET_WIDTH:
            scale_factor = TARGET_WIDTH / width
            new_width = int(width * scale_factor)
            new_height = int(height * scale_factor)
            
            pil_image = pil_image.resize((new_width, new_height), Image.Resampling.LANCZOS)
            print(f"    -> Upscaled to {new_width}x{new_height}")

        # 3. Enhance Sharpness (Subtle)
        enhancer = ImageEnhance.Sharpness(pil_image)
        pil_image = enhancer.enhance(1.4) 

        # 4. Enhance Contrast (Premium look)
        enhancer = ImageEnhance.Contrast(pil_image)
        pil_image = enhancer.enhance(1.15) 

        # 5. Add Subtle Dark Overlay (User request: for text readability)
        # Create a black layer with 25% opacity
        overlay = Image.new('RGBA', pil_image.size, (0, 0, 0, 64)) # 64/255 ~= 25%
        # Convert base to RGBA
        if pil_image.mode != 'RGBA':
            pil_image = pil_image.convert("RGBA")
        
        # Combine
        pil_image = Image.alpha_composite(pil_image, overlay)
        pil_image = pil_image.convert("RGB") # Convert back to RGB for WebP

        # Save
        filename = f"bg_{usage_suggestion.lower()}_p{i+1}_{img_index}.webp"
        filepath = os.path.join(OUTPUT_DIR, filename)
        
        pil_image.save(filepath, "WEBP", quality=90)
        
        extracted.append({
            "filename": filename,
            "usage": usage_suggestion,
            "original_size": f"{width}x{height}",
            "final_size": f"{new_width}x{new_height}",
            "path": filepath
        })

doc.close()

# Generate Report
with open(REPORT_FILE, "w") as f:
    f.write("# Extracted Background Assets Report\n\n")
    f.write(f"Processed file: `{PDF_PATH}`\n\n")
    f.write(f"Total High-Quality Images Extracted: {len(extracted)}\n\n")
    
    for img in extracted:
        f.write(f"## {img['filename']}\n")
        f.write(f"- **Suggested Usage**: {img['usage']}\n")
        f.write(f"- **Original Size**: {img['original_size']}\n")
        f.write(f"- **Final Size**: {img['final_size']}\n")
        f.write(f"- **Path**: `{img['path']}`\n\n")

print(f"Done! Extracted {len(extracted)} images to {OUTPUT_DIR}")
