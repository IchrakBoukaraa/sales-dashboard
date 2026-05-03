import { useState, useEffect } from "react"
import axios from "axios"
import StatsCards from "./components/StatsCards"
import SalesChart from "./components/SalesChart"
import TopProducts from "./components/TopProducts"
import PaymentBreakdown from "./components/PaymentBreakdown"
import "./index.css"

const API = "http://localhost:8000/api"

export default function App() {
  const [stats, setStats]       = useState(null)
  const [sales, setSales]       = useState([])
  const [products, setProducts] = useState([])
  const [payments, setPayments] = useState([])
  const [loading, setLoading]   = useState(true)
  const [time, setTime]         = useState(new Date())

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/stats`),
      axios.get(`${API}/sales`),
      axios.get(`${API}/top-products`),
      axios.get(`${API}/payments`),
    ]).then(([s, sa, p, pay]) => {
      setStats(s.data)
      setSales(sa.data)
      setProducts(p.data)
      setPayments(pay.data)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  if (loading) return <LoadingScreen />

  return (
    <div className="app-container">
      {/* Background ambient */}
      <div style={styles.ambientBg} />
      <div style={styles.ambientBg2} />

      {/* Header */}
      <header className="app-header">
        <div style={styles.headerLeft}>
          <div style={styles.logoMark}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="1" y="1" width="6" height="6" rx="1.5" fill="#3b82f6" opacity="0.9"/>
              <rect x="11" y="1" width="6" height="6" rx="1.5" fill="#10b981" opacity="0.7"/>
              <rect x="1" y="11" width="6" height="6" rx="1.5" fill="#8b5cf6" opacity="0.7"/>
              <rect x="11" y="11" width="6" height="6" rx="1.5" fill="#f59e0b" opacity="0.7"/>
            </svg>
          </div>
          <div>
            <h1 style={styles.title}>Supermarket Analytics</h1>
            <p style={styles.subtitle}>Jan – Mar 2019 &nbsp;·&nbsp; 1 000 transactions</p>
          </div>
        </div>

        <div className="header-right-content">
          <div style={styles.timeBadge}>
            <span style={styles.timeBadgeLabel}>LIVE</span>
            <span style={styles.timeBadgeClock}>
              {time.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          </div>
          <div style={styles.apiBadge}>
            <span style={styles.liveIndicator} />
            <span>FastAPI + pandas</span>
          </div>
        </div>
      </header>

      {/* Stats row */}
      <div className="animate-in" style={{ animationDelay: "0.05s", position: "relative", zIndex: 1 }}>
        <StatsCards stats={stats} />
      </div>

      {/* Main grid */}
      <div className="main-grid animate-in" style={{ animationDelay: "0.15s" }}>
        <SalesChart data={sales} />
        <TopProducts data={products} />
      </div>

      {/* Bottom row */}
      <div className="bottom-grid animate-in" style={{ animationDelay: "0.25s" }}>
        <PaymentBreakdown data={payments} />
        <InfoCard />
      </div>
    </div>
  )
}

/* ── Loading ────────────────────────────────────────── */
function LoadingScreen() {
  return (
    <div style={styles.loadingWrap}>
      <div style={styles.loadingSpinner} />
      <span style={styles.loadingText}>Loading data...</span>
    </div>
  )
}

/* ── Info card (period summary) ─────────────────────── */
function InfoCard() {
  const items = [
    { label: "Period", value: "Jan – Mar 2019" },
    { label: "Cities", value: "Yangon · Naypyitaw · Mandalay" },
    { label: "Branches", value: "A · B · C" },
    { label: "Source", value: "Supermarket Sales Dataset" },
  ]
  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      <div style={styles.sectionLabel}>About the dataset</div>
      <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
        {items.map(item => (
          <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{item.label}</span>
            <span style={{ fontSize: 12, color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>{item.value}</span>
          </div>
        ))}
      </div>
      <div style={styles.datasetTag}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
        </svg>
        Historical data · 2019
      </div>
    </div>
  )
}

/* ── Inline styles ──────────────────────────────────── */
const styles = {
  app: {
    minHeight: "100vh",
    background: "var(--bg-base)",
    color: "var(--text-primary)",
    fontFamily: "var(--font-sans)",
    padding: "2rem",
    maxWidth: 1440,
    margin: "0 auto",
    position: "relative",
    overflow: "hidden",
  },
  ambientBg: {
    position: "fixed",
    top: -200,
    left: -200,
    width: 600,
    height: 600,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  ambientBg2: {
    position: "fixed",
    bottom: -200,
    right: -200,
    width: 700,
    height: 700,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "2rem",
    paddingBottom: "1.5rem",
    borderBottom: "1px solid var(--border-subtle)",
    position: "relative",
    zIndex: 1,
    animation: "fadeIn 0.4s ease both",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },
  logoMark: {
    width: 40,
    height: 40,
    borderRadius: 10,
    background: "var(--bg-card)",
    border: "1px solid var(--border-soft)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  title: {
    fontSize: 20,
    fontWeight: 600,
    letterSpacing: "-0.4px",
    color: "var(--text-primary)",
    lineHeight: 1.2,
  },
  subtitle: {
    fontSize: 12,
    color: "var(--text-muted)",
    fontFamily: "var(--font-mono)",
    marginTop: 3,
    letterSpacing: "0.02em",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
  },
  timeBadge: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "var(--bg-card)",
    border: "1px solid var(--border-subtle)",
    borderRadius: 8,
    padding: "0.4rem 0.75rem",
  },
  timeBadgeLabel: {
    fontSize: 9,
    fontWeight: 600,
    letterSpacing: "0.1em",
    color: "var(--accent-green)",
    fontFamily: "var(--font-mono)",
  },
  timeBadgeClock: {
    fontSize: 12,
    fontFamily: "var(--font-mono)",
    color: "var(--text-secondary)",
    fontWeight: 400,
  },
  apiBadge: {
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "var(--bg-card)",
    border: "1px solid var(--border-subtle)",
    borderRadius: 8,
    padding: "0.4rem 0.75rem",
    fontSize: 11,
    fontFamily: "var(--font-mono)",
    color: "var(--text-muted)",
  },
  liveIndicator: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "var(--accent-green)",
    display: "inline-block",
    animation: "pulse-dot 2s ease-in-out infinite",
    boxShadow: "0 0 8px rgba(16,185,129,0.6)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "3fr 2fr",
    gap: "1rem",
    marginTop: "1rem",
    position: "relative",
    zIndex: 1,
  },
  bottomRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
    marginTop: "1rem",
    position: "relative",
    zIndex: 1,
  },
  fadeSection: {
    animation: "fadeInUp 0.5s ease both",
    position: "relative",
    zIndex: 1,
  },
  sectionLabel: {
    fontSize: 10,
    fontFamily: "var(--font-mono)",
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
  },
  datasetTag: {
    marginTop: "1.25rem",
    display: "flex",
    alignItems: "center",
    gap: "0.375rem",
    fontSize: 10,
    color: "var(--text-dim)",
    fontFamily: "var(--font-mono)",
  },
  loadingWrap: {
    minHeight: "100vh",
    background: "var(--bg-base)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
  },
  loadingSpinner: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    border: "2px solid var(--bg-elevated)",
    borderTopColor: "var(--accent-blue)",
    animation: "spin-slow 0.8s linear infinite",
  },
  loadingText: {
    fontFamily: "var(--font-mono)",
    fontSize: 12,
    color: "var(--text-muted)",
  },
}