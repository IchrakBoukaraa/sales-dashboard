# Supermarket Sales Analytics Dashboard 🛒📊

![Dashboard Preview](./Sales_dashboard.png)

A full-stack, real-time analytics dashboard built to visualize supermarket sales data. This project demonstrates the integration of a modern React frontend with a high-performance Python backend, offering insights into sales trends, product performance, and payment methods.

---

## ✨ Key Features
- **Real-time API Integration:** Frontend seamlessly communicates with a FastAPI backend to fetch live-processed data.
- **Interactive Visualizations:** Beautiful, responsive charts powered by **Recharts** to analyze sales by month, top products, and payment breakdowns.
- **Data Processing:** Robust data aggregation and analysis using **Pandas** on the backend.
- **Modern UI/UX:** Sleek, glassmorphism-inspired design with a dark/ambient theme, live clock, and CSS-in-JS styling.
- **Optimized Performance:** Fast load times with **Vite** and asynchronous API calls.

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Data Visualization:** Recharts
- **HTTP Client:** Axios
- **Styling:** Vanilla CSS (Custom properties, CSS Grid/Flexbox)

### Backend
- **Framework:** FastAPI
- **Data Analysis:** Pandas & NumPy
- **Server:** Uvicorn
- **Dataset:** Historical Supermarket Sales Dataset (Jan–Mar 2019)

---

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- Node.js (v18+)
- Python (3.9+)

### 1. Backend Setup (FastAPI)
Navigate to the backend directory, install dependencies, and start the server:
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```
*The backend API will run at `http://localhost:8000`*

### 2. Frontend Setup (React/Vite)
Open a new terminal, navigate to the frontend directory, install dependencies, and start the development server:
```bash
cd frontend
npm install
npm run dev
```
*The frontend application will be available at `http://localhost:5173`*

---

## 📂 Project Structure
```text
sales-dashboard/
├── backend/
│   ├── main.py               # App entry point & lifespan management
│   ├── config.py             # Centralized configuration
│   ├── schemas.py            # Pydantic response models
│   ├── services.py           # Data processing & business logic
│   ├── routes.py             # API route definitions
│   ├── requirements.txt      # Python dependencies
│   └── supermarket_sales.csv # Dataset
└── frontend/
    ├── src/
    │   ├── components/       # React components (Charts, Cards, etc.)
    │   ├── App.jsx           # Main application layout
    │   └── index.css         # Global styles and design system
    ├── package.json          # Node dependencies
    └── vite.config.js        # Vite configuration
```

## 🤝 Connect with me
Feel free to reach out if you have any questions or if you'd like to collaborate!
- **LinkedIn:** [Ichrak Boukara](https://www.linkedin.com/in/ichrak-boukara)
- **GitHub:** [IchrakBoukaraa](https://github.com/IchrakBoukaraa)
