# SmartSupply AI - AI-Powered Inventory & Supply Chain Intelligence

SmartSupply AI is a professional, high-performance SaaS dashboard designed for e-commerce sellers and grocery retailers. It leverages AI-driven insights to optimize inventory levels, predict demand patterns, track perishable goods, and monitor supplier reliability.

Built with a focus on **visual excellence** and **data-driven decision making**, it provides a premium experience similar to top-tier platforms like Stripe and Shopify.

---

## ✨ Key Features

### 📊 Intelligent Dashboards
- **Executive Summary**: Real-time overview of total products, low stock alerts, dead stock risks, and inventory health.
- **Sales Analytics**: Interactive AreaCharts and BarCharts visualizing revenue trends and demand forecasting vs. actual sales.
- **Top Product Intel**: Automated tracking of high-velocity items and their current health status.

### 🧠 AI Core Features
- **Demand Prediction**: Utilizes historical data to project 7-day and 30-day demand trends to prevent stockouts.
- **Risk Monitor**: AI-generated alerts for high-risk stock situations (e.g., expiry, slow-moving items).
- **Smart Bot (Leaf)**: A contextual AI assistant that helps users query inventory data, draft restock orders, and analyze supplier delays.

### 🥦 Specialized Retail Management
- **Grocery Expiry Tracker**: Built-in monitoring for perishable items with AI-driven decay scoring and "Action/Promotion" recommendations.
- **Inventory Lifecycle**: Monitors product states from initial stock to shelf-life end.

### 🚚 Supplier Intelligence
- **Reliability Scoring**: Automated performance ratings based on delivery times and shipment accuracy.
- **Marketplace Comparison**: Comparative analytics to help retailers choose the best partners for their supply chain.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Notifications**: [Sonner](https://sonner.stevenly.me/)
- **Aesthetics**: Custom Glassmorphism, Modern HSL Palette (Emerald & Deep Navy), Smooth Inter Typography.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Arunpandiyan-s/smartsupply_ai.git
   cd smartsupply_ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

---

## 📁 Project Structure

```text
src/
├── app/                  # Next.js App Router (Pages & Layouts)
│   ├── auth/             # Login & Sign-up workflows
│   ├── dashboard/        # Main Application Interface
│   │   ├── analytics/    # Deep dive reporting
│   │   ├── grocery/      # Perishable/Expiry tracking
│   │   ├── inventory/    # Product management
│   │   ├── risk/         # AI Alert monitoring
│   │   └── suppliers/    # Marketplace & Performance
├── components/           # Reusable UI Components
│   ├── chat/             # AI Bot - Leaf
│   ├── layout/           # Sidebar & Navigation
│   └── ui/               # Base shadcn/ui components
└── lib/                  # Utility functions & Theme config
```

---

## 🎨 Design Philosophy

- **Emerald Green (#10B981)**: Represents growth, health, and fresh inventory.
- **Deep Navy (#0F172A)**: Provides professional contrast and stability.
- **Interactive States**: Every button and card features smooth hover transitions and micro-animations.
- **Clarity First**: Tables and charts are optimized for readability on laptop-sized screens.

---

## 📜 Future Roadmap
- [ ] real-time Database Integration (PostgreSQL/Supabase).
- [ ] Multi-warehouse location support.
- [ ] Integration with Shopify and Amazon APIs.
- [ ] Advanced AI OCR for automated invoice processing.

---

Built with ❤️ by [SmartSupply AI Team]
