import os
import pandas as pd
import numpy as np
from datetime import datetime, timedelta

def generate_superstore_data(output_path, num_rows=1000):
    np.random.seed(42)
    
    categories = {
        'Technology': ['Smartphones', 'Laptops', 'Accessories', 'Printers'],
        'Furniture': ['Chairs', 'Tables', 'Bookcases', 'Furnishings'],
        'Office Supplies': ['Paper', 'Binders', 'Art', 'Appliances']
    }
    
    regions = ['East', 'West', 'Central', 'South']
    segments = ['Consumer', 'Corporate', 'Home Office']
    
    start_date = datetime(2024, 1, 1)
    
    data = []
    for i in range(num_rows):
        order_id = f"CA-2024-{100000 + i}"
        order_date = start_date + timedelta(days=int(np.random.randint(0, 900)))
        customer_id = f"CG-{10000 + np.random.randint(1, 500)}"
        segment = np.random.choice(segments)
        region = np.random.choice(regions)
        
        category = np.random.choice(list(categories.keys()))
        sub_category = np.random.choice(categories[category])
        
        product_names = {
            'Smartphones': ['iPhone 15 Pro', 'Samsung Galaxy S24', 'Google Pixel 8', 'OnePlus 12'],
            'Laptops': ['MacBook Air M3', 'Dell XPS 13', 'Lenovo ThinkPad X1', 'HP Spectre x360'],
            'Accessories': ['Logitech MX Master 3S', 'Anker USB-C Hub', 'Apple Pencil', 'Keychron K2 Keyboard'],
            'Printers': ['HP LaserJet Pro', 'Epson EcoTank', 'Canon imageCLASS', 'Brother HL-L2350DW'],
            'Chairs': ['Herman Miller Aeron', 'Steelcase Gesture', 'Secretlab Titan', 'Ergohuman Mesh'],
            'Tables': ['Standing Desk 140x70', 'Solid Oak Dining Table', 'Coffee Table Wood', 'Conference Table'],
            'Bookcases': ['Billy Bookcase', 'Industrial Pipe Shelves', 'Ladder Shelf', 'Corner Bookcase'],
            'Furnishings': ['LED Desk Lamp', 'Memory Foam Cushion', 'Area Rug 5x7', 'Desk Organizer'],
            'Paper': ['Premium Copy Paper A4', 'Cardstock Heavyweight', 'Sticky Notes Pack', 'Notebook Grid Journal'],
            'Binders': ['3-Ring Binder 2-inch', 'Presentation Folder', 'Sheet Protectors Pack', 'Expanding File Organizer'],
            'Art': ['Faber-Castell Dual Markers', 'Prismacolor Colored Pencils', 'Watercolor Paint Set', 'Sketchbook A4'],
            'Appliances': ['Mini Fridge 4L', 'Dyson Desk Fan', 'Nespresso Coffee Machine', 'Air Purifier Home']
        }
        
        product_name = np.random.choice(product_names[sub_category])
        quantity = int(np.random.randint(1, 10))
        
        base_prices = {
            'Smartphones': 800, 'Laptops': 1200, 'Accessories': 50, 'Printers': 250,
            'Chairs': 450, 'Tables': 350, 'Bookcases': 150, 'Furnishings': 40,
            'Paper': 15, 'Binders': 10, 'Art': 25, 'Appliances': 120
        }
        
        price = base_prices[sub_category] * (1 + np.random.uniform(-0.1, 0.1))
        sales = round(price * quantity, 2)
        
        # Margins: tech > supplies > furniture
        margin_map = {'Technology': 0.25, 'Office Supplies': 0.15, 'Furniture': 0.05}
        margin = margin_map[category] + np.random.uniform(-0.1, 0.15)
        profit = round(sales * margin, 2)
        
        data.append([
            order_id, order_date.strftime('%Y-%m-%d'), customer_id, segment,
            region, category, sub_category, product_name, sales, quantity, profit
        ])
        
    df = pd.DataFrame(data, columns=[
        'Order ID', 'Order Date', 'Customer ID', 'Segment', 'Region',
        'Category', 'Sub-Category', 'Product Name', 'Sales', 'Quantity', 'Profit'
    ])
    
    df.to_csv(output_path, index=False)
    print(f"Generated Superstore sales data: {df.shape[0]} rows saved to {output_path}")

def generate_amazon_data(output_path, num_rows=1200):
    np.random.seed(100)
    
    categories = ['Electronics', 'Home & Kitchen', 'Beauty & Personal Care', 'Clothing & Fashion', 'Sports & Outdoors']
    
    product_titles = {
        'Electronics': ['Wireless Earbuds Bluetooth 5.3', 'Fast Charging USB-C Cable', 'Smart Watch Fitness Tracker', 'Portable Bluetooth Speaker Waterproof', 'Noise Cancelling Headphones Over-Ear'],
        'Home & Kitchen': ['Stainless Steel Water Bottle 32oz', 'Digital Kitchen Scale Grams and Oz', 'Electric Kettle 1.7L', 'Bedsheet Set Queen Microfiber', 'Robot Vacuum Cleaner Self-Charging'],
        'Beauty & Personal Care': ['Organic Argan Oil for Hair & Skin', 'Electric Toothbrush Rechargeable', 'Vitamin C Facial Serum Anti-Aging', 'Moisturizing Cream Hyaluronic Acid', 'Bath Bombs Gift Set 12-Pack'],
        'Clothing & Fashion': ['Men\'s Athletic Crew Socks 6-Pack', 'Women\'s High Waisted Yoga Pants', 'Unisex Canvas Sneaker Low Top', 'Polarized Sunglasses UV Protection', 'Lightweight Hooded Windbreaker Jacket'],
        'Sports & Outdoors': ['Resistance Bands Set of 5', 'Yoga Mat Non-Slip with Carrying Strap', 'Camping Tent 4-Person Easy Setup', 'Adjustable Dumbbells Set', 'Hydration Backpack with 2L Bladder']
    }
    
    payment_methods = ['Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'Cash on Delivery']
    
    start_date = datetime(2024, 1, 1)
    
    data = []
    for i in range(num_rows):
        order_id = f"AMZ-2024-{200000 + i}"
        order_date = start_date + timedelta(days=int(np.random.randint(0, 900)))
        category = np.random.choice(categories)
        product_title = np.random.choice(product_titles[category])
        
        base_prices = {
            'Electronics': 45.0, 'Home & Kitchen': 35.0, 'Beauty & Personal Care': 20.0,
            'Clothing & Fashion': 25.0, 'Sports & Outdoors': 30.0
        }
        
        retail_price = base_prices[category] * (1 + np.random.uniform(0.1, 0.4))
        selling_price = base_prices[category] * (1 + np.random.uniform(-0.15, 0.1))
        
        # Ensure retail is higher or equal
        retail_price = max(retail_price, selling_price)
        
        rating = round(np.random.uniform(3.5, 4.9), 1)
        review_count = int(np.random.randint(10, 5000))
        payment_method = np.random.choice(payment_methods)
        quantity = int(np.random.randint(1, 4))
        sales = round(selling_price * quantity, 2)
        profit = round(sales * np.random.uniform(0.1, 0.35), 2)
        
        data.append([
            order_id, order_date.strftime('%Y-%m-%d'), category, product_title,
            round(selling_price, 2), round(retail_price, 2), rating, review_count,
            payment_method, quantity, sales, profit
        ])
        
    df = pd.DataFrame(data, columns=[
        'Order ID', 'Order Date', 'Category', 'Product Title', 'Selling Price',
        'Retail Price', 'Rating', 'Review Count', 'Payment Method', 'Quantity', 'Sales', 'Profit'
    ])
    
    df.to_csv(output_path, index=False)
    print(f"Generated Amazon sales data: {df.shape[0]} rows saved to {output_path}")

if __name__ == "__main__":
    data_dir = r"C:\Users\venka\.gemini\antigravity\scratch\sales-data-analysis\data"
    os.makedirs(data_dir, exist_ok=True)
    generate_superstore_data(os.path.join(data_dir, "superstore_sales.csv"))
    generate_amazon_data(os.path.join(data_dir, "amazon_sales.csv"))
