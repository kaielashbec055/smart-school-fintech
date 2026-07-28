# Smart School Fintech 🎓💳

A modern, comprehensive financial technology platform designed specifically for educational institutions. **Smart School Fintech** streamlines fee collections, transaction tracking, financial auditing, automated reconciliation, and AI-driven analytics for administrators, accountants, parents, and students.

---

## ✨ Features

### 🏛️ Administration & Management
* **Admin Dashboard:** High-level executive overview of total collections, pending dues, revenue trends, and operational metrics.
* **Accountant Portal:** Centralized workspace for managing daily ledger entries, verifying payments, and cash flow monitoring.
* **Student & Fee Management:** Manage student profiles, track fee status, create fee structures, assign discounts/scholarships, and set due dates.

### 💰 Transactions & Financial Audits
* **Fee Collection Hub:** Multi-channel fee collection (UPI, Cards, Net Banking, Cash) with instant digital receipt generation.
* **Transaction Audit & History:** Detailed audit trail with real-time status tracking, filtering, and export capabilities.
* **Automated Reconciliation:** Match bank statements with school receipts to identify discrepancies and streamline accounting.

### 🤖 AI Analytics & Reporting
* **AI Financial Insights:** Predictive analytics for fee collection trends, defaulter estimation, and intelligent budgeting suggestions.
* **Financial Reports & Exports:** Generate and download comprehensive financial summaries, receipts, and ledger reports in PDF (`jsPDF`) and Excel (`xlsx`) formats.

### 👥 Multi-Role Portals
* **Parent & Student Portals:** Personalized dashboards for viewing fee breakdowns, payment history, downloading receipts, and paying upcoming installments online.
* **Notifications & Alerts:** Real-time reminders for fee due dates, payment confirmations, and system announcements.

---

## 🛠️ Tech Stack

* **Frontend:** [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
* **Styling & UI:** [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) + [Lucide React Icons](https://lucide.dev/)
* **Data Visualization:** [Recharts](https://recharts.org/)
* **Document Generation:** [jsPDF](https://github.com/parallax/jsPDF) & `jspdf-autotable`, [XLSX](https://github.com/SheetJS/sheetjs)
* **Celebration Effects:** [canvas-confetti](https://github.com/catdad/canvas-confetti)
* **Backend Integration Ready:** Configured for [Firebase](https://firebase.google.com/) integration.

---

## 🚀 Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16+ recommended) installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kaielashbec055/smart-school-fintech.git
   cd smart-school-fintech
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

---

## 📦 Build & Deployment

To generate a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
smart-school-fintech/
├── src/
│   ├── components/       # Reusable layout and UI elements (Header, Sidebar, AppLayout)
│   ├── context/          # Context API providers (AuthContext)
│   ├── pages/            # Role dashboards and feature pages
│   ├── services/         # Mock data generator and mock API services
│   ├── App.jsx           # Routing & layout wrapper
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles & Tailwind directives
├── public/               # Static assets
├── index.html            # HTML template
├── tailwind.config.js    # Tailwind CSS configuration
└── vite.config.js        # Vite bundler configuration
```

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
