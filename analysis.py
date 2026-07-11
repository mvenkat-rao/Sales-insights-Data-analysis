import os
import json
import pandas as pd
import numpy as np

def run_analysis():
    project_dir = r"C:\Users\venka\.gemini\antigravity\scratch\sales-data-analysis"
    data_dir = os.path.join(project_dir, "data")
    output_dir = os.path.join(project_dir, "frontend", "src", "data")
    os.makedirs(output_dir, exist_ok=True)
    
    superstore_path = os.path.join(data_dir, "superstore_sales.csv")
    amazon_path = os.path.join(data_dir, "amazon_sales.csv")
    
    if not os.path.exists(superstore_path) or not os.path.exists(amazon_path):
        print("Data files not found! Run data_generator.py first.")
        return
        
    df_super = pd.read_csv(superstore_path)
    df_amz = pd.read_csv(amazon_path)
    
    # Ensure date column is datetime
    df_super['Order Date'] = pd.to_datetime(df_super['Order Date'])
    df_amz['Order Date'] = pd.to_datetime(df_amz['Order Date'])
    
    # ------------------ Superstore Analysis ------------------
    # 1. Monthly Sales & Profit
    df_super['YearMonth'] = df_super['Order Date'].dt.to_period('M')
    super_monthly = df_super.groupby('YearMonth').agg({'Sales': 'sum', 'Profit': 'sum'}).reset_index()
    super_monthly['YearMonth'] = super_monthly['YearMonth'].astype(str)
    super_monthly = super_monthly.sort_values('YearMonth').to_dict(orient='records')
    
    # 2. Best-Selling Products
    super_products = df_super.groupby(['Product Name', 'Category']).agg({'Sales': 'sum', 'Quantity': 'sum', 'Profit': 'sum'}).reset_index()
    super_products = super_products.sort_values(by='Sales', ascending=False).head(10).to_dict(orient='records')
    
    # 3. Top-Performing Regions
    super_regions = df_super.groupby('Region').agg({'Sales': 'sum', 'Profit': 'sum'}).reset_index()
    super_regions = super_regions.sort_values(by='Sales', ascending=False).to_dict(orient='records')
    
    # 4. Customer Segmentation
    # We will segment based on total Sales and Frequency (Order Count)
    customer_stats = df_super.groupby('Customer ID').agg({
        'Order ID': 'count',
        'Sales': 'sum',
        'Profit': 'sum'
    }).rename(columns={'Order ID': 'Frequency', 'Sales': 'MonetaryValue'})
    
    # Define thresholds
    q_freq = customer_stats['Frequency'].quantile(0.66)
    q_mon = customer_stats['MonetaryValue'].quantile(0.66)
    
    def segment_customer(row):
        if row['MonetaryValue'] >= q_mon and row['Frequency'] >= q_freq:
            return 'High-Value Champions'
        elif row['MonetaryValue'] >= q_mon or row['Frequency'] >= q_freq:
            return 'Loyal Customers'
        elif row['MonetaryValue'] < q_mon / 2:
            return 'At-Risk/Hibernating'
        else:
            return 'Needs Attention'
            
    customer_stats['Segment'] = customer_stats.apply(segment_customer, axis=1)
    super_segments = customer_stats.groupby('Segment').agg({
        'MonetaryValue': 'sum',
        'Profit': 'sum',
        'Frequency': 'count'
    }).rename(columns={'Frequency': 'Customer Count'}).reset_index().to_dict(orient='records')
    
    # 5. Profit Analysis by Category
    super_categories = df_super.groupby('Category').agg({'Sales': 'sum', 'Profit': 'sum'}).reset_index()
    super_categories['Profit Margin %'] = round((super_categories['Profit'] / super_categories['Sales']) * 100, 2)
    super_categories = super_categories.to_dict(orient='records')
    
    # 6. Sales Forecasting (using simple Linear Regression trendline on monthly sales)
    df_super_m = df_super.groupby('YearMonth').agg({'Sales': 'sum'}).reset_index()
    df_super_m['MonthIdx'] = np.arange(len(df_super_m))
    
    x = df_super_m['MonthIdx']
    y = df_super_m['Sales']
    slope, intercept = np.polyfit(x, y, 1)
    
    # Forecast next 6 months
    last_month = df_super['Order Date'].max()
    forecast_dates = [last_month + pd.DateOffset(months=i) for i in range(1, 7)]
    forecast_idx = np.arange(len(df_super_m), len(df_super_m) + 6)
    forecast_sales = slope * forecast_idx + intercept
    
    # Ensure no negative sales
    forecast_sales = np.clip(forecast_sales, 0, None)
    
    forecast_list = []
    # Add historical
    for index, row in df_super_m.iterrows():
        forecast_list.append({
            'Month': str(row['YearMonth']),
            'Actual Sales': round(row['Sales'], 2),
            'Forecasted Sales': None
        })
    # Add forecast
    for dt, val in zip(forecast_dates, forecast_sales):
        forecast_list.append({
            'Month': dt.strftime('%Y-%m'),
            'Actual Sales': None,
            'Forecasted Sales': round(val, 2)
        })
        
    # ------------------ Amazon Analysis ------------------
    # 1. Monthly Sales
    df_amz['YearMonth'] = df_amz['Order Date'].dt.to_period('M')
    amz_monthly = df_amz.groupby('YearMonth').agg({'Sales': 'sum', 'Profit': 'sum'}).reset_index()
    amz_monthly['YearMonth'] = amz_monthly['YearMonth'].astype(str)
    amz_monthly = amz_monthly.sort_values('YearMonth').to_dict(orient='records')
    
    # 2. Top Selling Products (by Sales volume)
    amz_products = df_amz.groupby(['Product Title', 'Category']).agg({
        'Sales': 'sum',
        'Quantity': 'sum',
        'Rating': 'mean',
        'Review Count': 'sum'
    }).reset_index()
    amz_products['Rating'] = round(amz_products['Rating'], 2)
    amz_products = amz_products.sort_values(by='Sales', ascending=False).head(10).to_dict(orient='records')
    
    # 3. Payment Method Analysis
    amz_payments = df_amz.groupby('Payment Method').agg({'Sales': 'sum', 'Quantity': 'sum'}).reset_index()
    amz_payments = amz_payments.sort_values(by='Sales', ascending=False).to_dict(orient='records')
    
    # 4. Category Performance
    amz_categories = df_amz.groupby('Category').agg({
        'Sales': 'sum',
        'Profit': 'sum',
        'Quantity': 'sum',
        'Rating': 'mean'
    }).reset_index()
    amz_categories['Rating'] = round(amz_categories['Rating'], 2)
    amz_categories = amz_categories.sort_values(by='Sales', ascending=False).to_dict(orient='records')
    
    # Combine everything into one analysis object
    analysis_data = {
        'metadata': {
            'last_updated': datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
            'superstore_total_sales': round(df_super['Sales'].sum(), 2),
            'superstore_total_profit': round(df_super['Profit'].sum(), 2),
            'amazon_total_sales': round(df_amz['Sales'].sum(), 2),
            'amazon_total_profit': round(df_amz['Profit'].sum(), 2),
        },
        'superstore': {
            'monthly_sales': super_monthly,
            'best_sellers': super_products,
            'regions': super_regions,
            'segments': super_segments,
            'categories': super_categories,
            'forecast': forecast_list
        },
        'amazon': {
            'monthly_sales': amz_monthly,
            'best_sellers': amz_products,
            'payments': amz_payments,
            'categories': amz_categories
        }
    }
    
    # Output to JSON
    json_path = os.path.join(output_dir, "analysis_data.json")
    with open(json_path, 'w') as f:
        json.dump(analysis_data, f, indent=4)
        
    print(f"Analysis completed successfully! Results written to {json_path}")

if __name__ == "__main__":
    from datetime import datetime
    run_analysis()
