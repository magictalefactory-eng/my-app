# 🐄 AL Faisal Dairy Farms — POS System

A full-featured Point of Sale and Farm Management System for **AL Faisal Dairy Farms**, Burewala / Tufailabad.

## Features

- **Bilingual** — Full English & Urdu (اردو) support with RTL layout
- **Dashboard** — Live production stats, revenue charts, recent dispatches
- **Wholesale** — Track Olpers (Engro) & Angrooh milk dispatches, payments
- **Retail POS** — Product cards, shopping cart, printable receipts
- **Analytics** — Weekly revenue breakdown, buyer split, fat % trends
- **User Management** — Owner & Worker roles with access control

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
git clone https://github.com/YOUR_USERNAME/alfaisal-dairy-pos.git
cd alfaisal-dairy-pos
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Demo Logins

| Role   | Username | Password | Access |
|--------|----------|----------|--------|
| Owner  | `owner`  | `1234`   | Full access — all pages |
| Worker | `worker` | `1234`   | Retail POS only |

## Tech Stack

- **React** (Create React App)
- **Recharts** — Charts and graphs
- **Google Fonts** — Baloo 2, Poppins, Noto Nastaliq Urdu

## Pages

| Page | Description |
|------|-------------|
| Dashboard | Today's production, sales, pending payments, cow count |
| Wholesale | Log milk dispatches to Olpers/Angrooh, mark payments |
| Retail POS | Sell products, manage cart, print receipts |
| Analytics | Revenue trends, buyer split, fat % chart |
| Users | Add/edit/remove staff with role-based access |

## Folder Structure

```
src/
  App.jsx       # Main application (all components)
  index.js      # React entry point
  index.css     # Global reset
```

---

**AL Faisal Dairy Farms** — Burewala / Tufailabad  
*خالص دودھ، خالص اعتماد — Pure Milk, Pure Trust*
