
import fitz

PDF_PATH = r"C:\Users\varri\Downloads\youvi.pdf"

print(f"Opening PDF: {PDF_PATH}")
try:
    doc = fitz.open(PDF_PATH)
except Exception as e:
    print(f"Error opening PDF: {e}")
    exit(1)

print(f"Processing {len(doc)} pages...")

count = 0
for i, page in enumerate(doc):
    images = page.get_images(full=True)
    if not images:
        continue
        
    for img_index, img in enumerate(images):
        xref = img[0]
        base_image = doc.extract_image(xref)
        width = base_image["width"]
        height = base_image["height"]
        
        print(f"Page {i+1} Img {img_index}: {width}x{height} - Area: {width*height}")
        count += 1

print(f"Total images found: {count}")
