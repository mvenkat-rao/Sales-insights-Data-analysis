import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  MapPin, 
  Users, 
  Globe, 
  Mail, 
  Phone, 
  Briefcase, 
  Download, 
  Layers, 
  Activity, 
  Info,
  Calendar,
  Sparkles,
  PieChart as PieIcon, 
  CreditCard as CardIcon 
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar, Pie, Doughnut } from 'react-chartjs-2';
import analysisData from './data/analysis_data.json';

const Github = ({ size = 24, className, style, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 24, className, style, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [showPortfolioModal, setShowPortfolioModal] = useState(false);
  
  // Format numbers to currency format
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(value);
  };

  const handleEmailClick = (e) => {
    e.preventDefault();
    setShowEmailModal(true);
    // Also trigger mailto
    window.location.href = "mailto:venkatmallapuram7@gmail.com";
  };

  const handlePortfolioClick = (e) => {
    e.preventDefault();
    setShowPortfolioModal(true);
    // Wait a brief moment then open the page in a new window
    setTimeout(() => {
      window.open("https://venkatportfolioo.netlify.app", "_blank");
    }, 1500);
  };

  // Safe checks for loaded data
  if (!analysisData) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-900 text-white">
        <div className="text-center">
          <Activity className="animate-spin h-10 w-10 text-blue-500 mx-auto mb-4" />
          <p>Loading analytics data pipeline...</p>
        </div>
      </div>
    );
  }

  const { metadata, superstore, amazon } = analysisData;

  // --- Charts configurations ---
  
  // Superstore Monthly Sales & Profit
  const superMonthlyLabels = superstore.monthly_sales.map(m => m.YearMonth);
  const superMonthlySales = superstore.monthly_sales.map(m => m.Sales);
  const superMonthlyProfit = superstore.monthly_sales.map(m => m.Profit);

  const superMonthlyData = {
    labels: superMonthlyLabels,
    datasets: [
      {
        label: 'Sales ($)',
        data: superMonthlySales,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Profit ($)',
        data: superMonthlyProfit,
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  // Superstore Categories Profit Margins
  const superCategoryLabels = superstore.categories.map(c => c.Category);
  const superCategoryMargins = superstore.categories.map(c => c['Profit Margin %']);
  const superCategorySales = superstore.categories.map(c => c.Sales);

  const superCategoryData = {
    labels: superCategoryLabels,
    datasets: [
      {
        label: 'Sales ($)',
        data: superCategorySales,
        backgroundColor: ['rgba(59, 130, 246, 0.75)', 'rgba(6, 182, 212, 0.75)', 'rgba(168, 85, 247, 0.75)'],
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      }
    ]
  };

  // Superstore Regions Sales
  const superRegionLabels = superstore.regions.map(r => r.Region);
  const superRegionSales = superstore.regions.map(r => r.Sales);
  const superRegionData = {
    labels: superRegionLabels,
    datasets: [
      {
        label: 'Sales by Region ($)',
        data: superRegionSales,
        backgroundColor: 'rgba(6, 182, 212, 0.65)',
        borderColor: '#06b6d4',
        borderWidth: 2,
        borderRadius: 6
      }
    ]
  };

  // Superstore Customer Segments
  const superSegmentLabels = superstore.segments.map(s => s.Segment);
  const superSegmentCounts = superstore.segments.map(s => s['Customer Count']);
  const superSegmentData = {
    labels: superSegmentLabels,
    datasets: [
      {
        data: superSegmentCounts,
        backgroundColor: ['#10b981', '#3b82f6', '#f43f5e', '#a855f7'],
        borderWidth: 0,
      }
    ]
  };

  // Amazon Monthly Sales
  const amzMonthlyLabels = amazon.monthly_sales.map(m => m.YearMonth);
  const amzMonthlySales = amazon.monthly_sales.map(m => m.Sales);
  const amzMonthlyProfit = amazon.monthly_sales.map(m => m.Profit);

  const amzMonthlyData = {
    labels: amzMonthlyLabels,
    datasets: [
      {
        label: 'Amazon Sales ($)',
        data: amzMonthlySales,
        borderColor: '#f59e0b',
        backgroundColor: 'rgba(245, 158, 11, 0.08)',
        fill: true,
        tension: 0.3,
      },
      {
        label: 'Amazon Profit ($)',
        data: amzMonthlyProfit,
        borderColor: '#ec4899',
        backgroundColor: 'rgba(236, 72, 153, 0.08)',
        fill: true,
        tension: 0.3,
      }
    ]
  };

  // Amazon Categories
  const amzCategoryLabels = amazon.categories.map(c => c.Category);
  const amzCategorySales = amazon.categories.map(c => c.Sales);
  const amzCategoryData = {
    labels: amzCategoryLabels,
    datasets: [
      {
        data: amzCategorySales,
        backgroundColor: ['#3b82f6', '#14b8a6', '#f43f5e', '#a855f7', '#f59e0b'],
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)'
      }
    ]
  };

  // Amazon Payments
  const amzPaymentLabels = amazon.payments.map(p => p['Payment Method']);
  const amzPaymentSales = amazon.payments.map(p => p.Sales);
  const amzPaymentData = {
    labels: amzPaymentLabels,
    datasets: [
      {
        data: amzPaymentSales,
        backgroundColor: ['#10b981', '#06b6d4', '#6366f1', '#a855f7', '#f43f5e'],
        borderWidth: 0,
      }
    ]
  };

  // Sales Forecasting Chart
  const forecastLabels = superstore.forecast.map(f => f.Month);
  const actualSalesSeries = superstore.forecast.map(f => f['Actual Sales']);
  const forecastSalesSeries = superstore.forecast.map(f => f['Forecasted Sales']);

  const forecastData = {
    labels: forecastLabels,
    datasets: [
      {
        label: 'Actual Historical Sales ($)',
        data: actualSalesSeries,
        borderColor: '#3b82f6',
        backgroundColor: 'transparent',
        pointBackgroundColor: '#3b82f6',
        tension: 0.4,
        spanGaps: true
      },
      {
        label: '6-Month Forecast projection ($)',
        data: forecastSalesSeries,
        borderColor: '#a855f7',
        borderDash: [5, 5],
        backgroundColor: 'transparent',
        pointBackgroundColor: '#a855f7',
        tension: 0.4,
        spanGaps: true
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#94a3b8',
          font: { family: 'Outfit', size: 12 }
        }
      },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.03)' },
        ticks: { color: '#94a3b8', font: { family: 'Outfit' } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.03)' },
        ticks: { color: '#94a3b8', font: { family: 'Outfit' } }
      }
    }
  };

  return (
    <div className="dashboard-container">
      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar glass-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
          <div style={{ padding: '0.5rem', background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', borderRadius: '8px' }}>
            <TrendingUp size={24} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0, letterSpacing: '-0.025em' }}>
              Sales Insights
            </h2>
            <span style={{ fontSize: '0.75rem', color: 'var(--accent-cyan)', fontWeight: '600' }}>DATA PIPELINE ACTIVE</span>
          </div>
        </div>

        <nav style={{ flexGrow: 1 }}>
          <div
            onClick={() => setActiveTab('overview')}
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
          >
            <Layers size={18} />
            Overview Dashboard
          </div>
          <div
            onClick={() => setActiveTab('superstore')}
            className={`nav-item ${activeTab === 'superstore' ? 'active' : ''}`}
          >
            <ShoppingBag size={18} />
            Superstore Insights
          </div>
          <div
            onClick={() => setActiveTab('amazon')}
            className={`nav-item ${activeTab === 'amazon' ? 'active' : ''}`}
          >
            <Globe size={18} />
            Amazon Insights
          </div>
          <div
            onClick={() => setActiveTab('forecasting')}
            className={`nav-item ${activeTab === 'forecasting' ? 'active' : ''}`}
          >
            <Activity size={18} />
            Predictive Forecast
          </div>
          <div
            onClick={() => setActiveTab('developer')}
            className={`nav-item ${activeTab === 'developer' ? 'active' : ''}`}
          >
            <Briefcase size={18} />
            About Mallapuram
          </div>
        </nav>

        {/* Small Profile Widget */}
        <div className="glass-card" style={{ padding: '1rem', marginTop: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a855f7, #f43f5e)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              color: 'white',
              fontSize: '1.1rem'
            }}>
              MV
            </div>
            <div style={{ overflow: 'hidden' }}>
              <h4 style={{ margin: 0, fontSize: '0.875rem', fontWeight: '600', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                M. Venkatarao
              </h4>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Lead Analyst</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', justifyContent: 'space-between' }}>
            <a href="mailto:venkatmallapuram7@gmail.com" onClick={handleEmailClick} style={{ color: 'var(--text-secondary)' }} title="Email Venkat">
              <Mail size={16} />
            </a>
            <a href="https://github.com/mvenkat-rao?tab=repositories" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="GitHub Repositories">
              <Github size={16} />
            </a>
            <a href="https://linkedin.com/in/mallapuram-venkatarao-0ab7a42b1" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="LinkedIn Profile">
              <Linkedin size={16} />
            </a>
            <a href="#" onClick={handlePortfolioClick} style={{ color: 'var(--text-secondary)' }} title="Portfolio Website">
              <Globe size={16} />
            </a>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="main-content">
        
        {/* HEADER SECTION */}
        <header className="glass-panel" style={{ padding: '1.5rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="badge badge-blue">Sales Data Project v1.0</span>
              <div className="pulsing-dot"></div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Pipeline Updated: {metadata.last_updated}</span>
            </div>
            <h1 className="gradient-text" style={{ fontSize: '2rem', fontWeight: '800', margin: '0.25rem 0 0 0', letterSpacing: '-0.03em' }}>
              {activeTab === 'overview' && "Executive Business Performance Overview"}
              {activeTab === 'superstore' && "Superstore Corporate Retail Analytics"}
              {activeTab === 'amazon' && "Amazon Global Marketplace Analytics"}
              {activeTab === 'forecasting' && "Predictive Sales & Trend Forecasting"}
              {activeTab === 'developer' && "Lead Project Architect Profile"}
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            {/* Quick action buttons */}
            <a href="mailto:venkatmallapuram7@gmail.com" onClick={handleEmailClick} className="social-icon-btn email" title="Contact Email">
              <Mail size={20} />
            </a>
            <a href="https://github.com/mvenkat-rao?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-icon-btn github" title="GitHub Repositories">
              <Github size={20} />
            </a>
            <a href="https://linkedin.com/in/mallapuram-venkatarao-0ab7a42b1" target="_blank" rel="noopener noreferrer" className="social-icon-btn linkedin" title="LinkedIn Profile">
              <Linkedin size={20} />
            </a>
            <a href="#" onClick={handlePortfolioClick} className="social-icon-btn portfolio" title="View Portfolio Website">
              <Globe size={20} />
            </a>
          </div>
        </header>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            {/* High-level KPIs */}
            <div className="stats-grid">
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Superstore Sales</span>
                  <DollarSign color="#3b82f6" />
                </div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                  {formatCurrency(metadata.superstore_total_sales)}
                </h3>
                <span className="badge badge-blue">USA Retail Network</span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Superstore Profit</span>
                  <TrendingUp color="#10b981" />
                </div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                  {formatCurrency(metadata.superstore_total_profit)}
                </h3>
                <span className="badge badge-emerald">
                  Margin: {((metadata.superstore_total_profit / metadata.superstore_total_sales) * 100).toFixed(1)}%
                </span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Amazon Sales</span>
                  <DollarSign color="#f59e0b" />
                </div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                  {formatCurrency(metadata.amazon_total_sales)}
                </h3>
                <span className="badge badge-cyan">E-commerce Marketplace</span>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Amazon Net Profit</span>
                  <TrendingUp color="#ec4899" />
                </div>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>
                  {formatCurrency(metadata.amazon_total_profit)}
                </h3>
                <span className="badge badge-rose">
                  Margin: {((metadata.amazon_total_profit / metadata.amazon_total_sales) * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            {/* Performance charts */}
            <div className="chart-grid">
              <div className="glass-panel" style={{ padding: '1.5rem', height: '350px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Superstore vs Amazon Monthly Trend</h3>
                <div style={{ height: '260px' }}>
                  <Line 
                    data={{
                      labels: superMonthlyLabels,
                      datasets: [
                        {
                          label: 'Superstore Sales',
                          data: superMonthlySales,
                          borderColor: '#3b82f6',
                          tension: 0.3
                        },
                        {
                          label: 'Amazon Sales',
                          data: amzMonthlySales,
                          borderColor: '#f59e0b',
                          tension: 0.3
                        }
                      ]
                    }} 
                    options={chartOptions} 
                  />
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', height: '350px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Amazon Category Contribution</h3>
                <div style={{ height: '260px', display: 'flex', justifyContent: 'center' }}>
                  <Doughnut data={amzCategoryData} options={{...chartOptions, cutout: '60%'}} />
                </div>
              </div>
            </div>

            {/* User Portfolio Showcase Banner */}
            <div className="glass-panel glow-btn" style={{ padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)', border: '1px solid rgba(59, 130, 246, 0.3)', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'white', fontSize: '1.75rem', fontWeight: '800' }}>
                  <Sparkles style={{ margin: 'auto' }} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700' }}>Check out my Full Developer Portfolio</h3>
                  <p style={{ margin: '0.25rem 0 0 0', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                    Click to view my projects, certificates, interactive visualizations and responsive websites.
                  </p>
                </div>
              </div>
              <button 
                onClick={handlePortfolioClick} 
                style={{ 
                  background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', 
                  border: 'none', 
                  color: 'white', 
                  padding: '0.75rem 1.5rem', 
                  borderRadius: '10px', 
                  fontWeight: '600', 
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(6, 182, 212, 0.4)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Visit venkatportfolioo.netlify.app
              </button>
            </div>
          </div>
        )}

        {/* SUPERSTORE INSIGHTS */}
        {activeTab === 'superstore' && (
          <div>
            <div className="chart-grid">
              <div className="glass-panel" style={{ padding: '1.5rem', height: '380px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Monthly Performance (Sales vs Profit)</h3>
                <div style={{ height: '300px' }}>
                  <Line data={superMonthlyData} options={chartOptions} />
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', height: '380px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Category Distribution</h3>
                <div style={{ height: '300px' }}>
                  <Bar data={superCategoryData} options={chartOptions} />
                </div>
              </div>
            </div>

            <div className="chart-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="glass-panel" style={{ padding: '1.5rem', height: '350px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Regional Contribution</h3>
                <div style={{ height: '260px' }}>
                  <Bar data={superRegionData} options={chartOptions} />
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', height: '350px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Customer Segmentation Analysis</h3>
                <div style={{ height: '260px', display: 'flex', justifyContent: 'center' }}>
                  <Pie data={superSegmentData} options={chartOptions} />
                </div>
              </div>
            </div>

            {/* Best Sellers Table */}
            <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Superstore: Top 5 Best-Selling Products</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th style={{ textAlign: 'right' }}>Quantity Sold</th>
                      <th style={{ textAlign: 'right' }}>Total Sales</th>
                      <th style={{ textAlign: 'right' }}>Total Profit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {superstore.best_sellers.slice(0, 5).map((prod, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: '500' }}>{prod['Product Name']}</td>
                        <td>
                          <span className={`badge ${
                            prod.Category === 'Technology' ? 'badge-blue' : 
                            prod.Category === 'Office Supplies' ? 'badge-teal' : 'badge-purple'
                          }`}>
                            {prod.Category}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>{prod.Quantity}</td>
                        <td style={{ textAlign: 'right', fontWeight: '600' }}>{formatCurrency(prod.Sales)}</td>
                        <td style={{ textAlign: 'right', color: prod.Profit >= 0 ? '#10b981' : '#f43f5e' }}>
                          {formatCurrency(prod.Profit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* AMAZON INSIGHTS */}
        {activeTab === 'amazon' && (
          <div>
            <div className="chart-grid">
              <div className="glass-panel" style={{ padding: '1.5rem', height: '380px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Marketplace Monthly Trends</h3>
                <div style={{ height: '300px' }}>
                  <Line data={amzMonthlyData} options={chartOptions} />
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', height: '380px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Preferred Payment Methods</h3>
                <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                  <Doughnut data={amzPaymentData} options={chartOptions} />
                </div>
              </div>
            </div>

            {/* Best Sellers Grid */}
            <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '1rem' }}>Amazon: Top 5 Highest Performing Products</h3>
              <div style={{ overflowX: 'auto' }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Product Title</th>
                      <th>Category</th>
                      <th style={{ textAlign: 'center' }}>Avg Customer Rating</th>
                      <th style={{ textAlign: 'right' }}>Review Volume</th>
                      <th style={{ textAlign: 'right' }}>Total Revenue</th>
                    </tr>
                  </thead>
                  <tbody>
                    {amazon.best_sellers.slice(0, 5).map((prod, idx) => (
                      <tr key={idx}>
                        <td style={{ fontWeight: '500' }}>{prod['Product Title']}</td>
                        <td>
                          <span className="badge badge-cyan">{prod.Category}</span>
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                            <span style={{ color: '#fbbf24', fontWeight: '700' }}>★</span>
                            <span>{prod.Rating}</span>
                          </div>
                        </td>
                        <td style={{ textAlign: 'right' }}>{prod['Review Count']}</td>
                        <td style={{ textAlign: 'right', fontWeight: '600', color: 'var(--accent-cyan)' }}>{formatCurrency(prod.Sales)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* FORECASTING TAB */}
        {activeTab === 'forecasting' && (
          <div>
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <Activity className="text-purple-400" size={28} />
                <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>Predictive Sales Projections</h2>
              </div>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', margin: 0 }}>
                This predictive dashboard uses a <strong>Simple Linear Regression Model</strong> built in Python using Numpy and Pandas. 
                By computing the regression coefficient (slope) on historical monthly transactions, it generates projection bounds for 
                the upcoming 6 months. This forecast serves as a benchmark for stocking inventory and planning operational capacities.
              </p>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', height: '450px', marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Superstore Sales: 6-Month Predictive Forecast</h3>
              <div style={{ height: '370px' }}>
                <Line data={forecastData} options={chartOptions} />
              </div>
            </div>

            <div className="stats-grid">
              <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-purple)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Forecast Algorithm</h4>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '1.1rem' }}>Linear Ordinary Least Squares (OLS)</p>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-blue)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Forecast Period</h4>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '1.1rem' }}>6 Months (Future Projections)</p>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-teal)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Forecast Trend</h4>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '1.1rem', color: '#10b981' }}>Steady Growth (Positive Slope)</p>
              </div>
            </div>
          </div>
        )}

        {/* DEVELOPER PROFILE / CONTACT DETAILS */}
        {activeTab === 'developer' && (
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center', marginBottom: '2rem', position: 'relative', overflow: 'hidden' }}>
              {/* Background gradient design */}
              <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-20%',
                width: '140%',
                height: '140%',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 0%, rgba(0, 0, 0, 0) 70%)',
                pointerEvents: 'none'
              }}></div>
              
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4, #a855f7)',
                margin: '0 auto 1.5rem auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '3rem',
                fontWeight: '800',
                boxShadow: '0 10px 25px rgba(59, 130, 246, 0.3)',
                border: '4px solid rgba(255, 255, 255, 0.1)'
              }}>
                MV
              </div>

              <h2 style={{ fontSize: '2.25rem', fontWeight: '800', margin: '0 0 0.25rem 0' }}>Mallapuram venkatarao</h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', fontWeight: '600', margin: '0 0 1.5rem 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Business Analyst & Full Stack Developer
              </p>

              {/* Social action buttons with custom hover highlights */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
                <a href="mailto:venkatmallapuram7@gmail.com" onClick={handleEmailClick} className="social-icon-btn email" title="Send Email">
                  <Mail size={24} />
                </a>
                <a href="https://github.com/mvenkat-rao?tab=repositories" target="_blank" rel="noopener noreferrer" className="social-icon-btn github" title="GitHub Repositories">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/mallapuram-venkatarao-0ab7a42b1" target="_blank" rel="noopener noreferrer" className="social-icon-btn linkedin" title="LinkedIn Profile">
                  <Linkedin size={24} />
                </a>
                <a href="#" onClick={handlePortfolioClick} className="social-icon-btn portfolio" title="Portfolio Link">
                  <Globe size={24} />
                </a>
                <a href="tel:9177916981" className="social-icon-btn phone" title="Call Mobile">
                  <Phone size={24} />
                </a>
              </div>

              {/* Profile details grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', textAlign: 'left' }}>
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Email Address</span>
                  <p style={{ margin: '0.25rem 0 0 0', fontWeight: '600', fontSize: '0.95rem', overflowWrap: 'anywhere' }}>venkatmallapuram7@gmail.com</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Mobile Phone</span>
                  <p style={{ margin: '0.25rem 0 0 0', fontWeight: '600', fontSize: '0.95rem' }}>+91 9177916981</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>GitHub</span>
                  <p style={{ margin: '0.25rem 0 0 0', fontWeight: '600', fontSize: '0.95rem' }}>github.com/mvenkat-rao</p>
                </div>
                <div className="glass-card" style={{ padding: '1.25rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>LinkedIn ID</span>
                  <p style={{ margin: '0.25rem 0 0 0', fontWeight: '600', fontSize: '0.95rem' }}>mallapuram-venkatarao</p>
                </div>
              </div>
            </div>

            {/* Quick Skills Profile Card */}
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>Technical Skillset</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span className="badge badge-blue">Python</span>
                <span className="badge badge-cyan">Pandas & NumPy</span>
                <span className="badge badge-teal">Matplotlib / Seaborn</span>
                <span className="badge badge-purple">Power BI Desktop</span>
                <span className="badge badge-emerald">React.js & Vite</span>
                <span className="badge badge-rose">HTML5 / CSS3 / ES6+</span>
                <span className="badge badge-blue">Sales Forecasting</span>
                <span className="badge badge-cyan">RFM Customer Segmentation</span>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: Email Info */}
      {showEmailModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-panel" style={{ padding: '2rem', maxWidth: '400px', width: '90%', textAlign: 'center' }}>
            <div style={{
              width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(234, 67, 53, 0.1)',
              color: '#ea4335', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem auto'
            }}>
              <Mail size={24} />
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>Email Contact Selected</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Your default email client is being opened. You can also manually email to:
              <strong style={{ display: 'block', color: 'white', marginTop: '0.5rem', fontSize: '1rem' }}>
                venkatmallapuram7@gmail.com
              </strong>
            </p>
            <button 
              onClick={() => setShowEmailModal(false)}
              style={{
                background: '#ea4335', color: 'white', border: 'none', padding: '0.5rem 1.5rem',
                borderRadius: '6px', cursor: 'pointer', fontWeight: '600'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* MODAL: Portfolio Transition */}
      {showPortfolioModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)'
        }}>
          <div className="glass-panel" style={{ padding: '2rem', maxWidth: '450px', width: '90%', textAlign: 'center' }}>
            <div style={{
              width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)',
              color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1.5rem auto', animation: 'spin 4s linear infinite'
            }}>
              <Globe size={32} />
            </div>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>Opening Portfolio Website</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Redirecting you to:
              <strong style={{ display: 'block', color: 'var(--accent-cyan)', marginTop: '0.5rem', fontSize: '1rem' }}>
                venkatportfolioo.netlify.app
              </strong>
            </p>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
              Opening in a new tab...
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
