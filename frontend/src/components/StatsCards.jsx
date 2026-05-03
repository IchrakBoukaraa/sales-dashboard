import { useEffect, useRef } from "react"

const CARDS_CONFIG = [
  {
    key: "revenue",
    label: "Revenue",
    accent: "#3b82f6",
    glow: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.2)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
  {
    key: "orders",
    label: "Orders",
    accent: "#10b981",
    glow: "rgba(16,185,129,0.12)",
    border: "rgba(16,185,129,0.2)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
  },
  {
    key: "rating",
    label: "Customer Satisfaction",
    accent: "#f59e0b",
    glow: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.2)",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
]

function AnimatedValue({ value, prefix = "", suffix = "" }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    ref.current.style.animation = "none"
    ref.current.offsetHeight // reflow
    ref.current.style.animation = "count-up 0.5s ease both"
  }, [value])

  return (
    <span ref={ref} style={{ display: "inline-block" }}>
      {prefix}{value}{suffix}
    </span>
  )
}

export default function StatsCards({ stats }) {
  const cards = [
    {
      ...CARDS_CONFIG[0],
      value: `$${stats.total_revenue.toLocaleString()}`,
      tag: stats.top_city,
      tagLabel: "Top City",
    },
    {
      ...CARDS_CONFIG[1],
      value: stats.total_orders.toLocaleString(),
      tag: `$${stats.avg_order}`,
      tagLabel: "Avg Order",
    },
    {
      ...CARDS_CONFIG[2],
      value: `${stats.avg_rating}`,
      tag: stats.top_product?.split(" ").slice(0, 2).join(" "),
      tagLabel: "Top Product",
    },
  ]

  return (
    <div className="stats-grid">
      {cards.map((c, idx) => (
        <StatCard key={c.key} card={c} delay={idx * 0.08} />
      ))}
    </div>
  )
}

function StatCard({ card: c, delay }) {
  const ref = useRef(null)

  const handleEnter = () => {
    if (!ref.current) return
    ref.current.style.borderColor = c.border
    ref.current.style.boxShadow   = `0 0 32px ${c.glow}, 0 4px 16px rgba(0,0,0,0.4)`
    ref.current.style.transform   = "translateY(-2px)"
  }
  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.borderColor = "var(--border-subtle)"
    ref.current.style.boxShadow   = "none"
    ref.current.style.transform   = "translateY(0)"
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "1.5rem",
        cursor: "default",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease",
        animation: `fadeInUp 0.5s ease ${delay}s both`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0,
        height: 2,
        background: `linear-gradient(90deg, ${c.accent}, transparent)`,
        borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
      }} />

      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        top: -40, left: -40,
        width: 120, height: 120,
        borderRadius: "50%",
        background: c.glow,
        filter: "blur(30px)",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.25rem" }}>
        <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)" }}>
          {c.label}
        </span>
        <div style={{
          width: 30, height: 30,
          borderRadius: 8,
          background: `${c.glow}`,
          border: `1px solid ${c.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: c.accent,
        }}>
          {c.icon}
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: 30, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-1px", lineHeight: 1, marginBottom: "1rem" }}>
        <AnimatedValue value={c.value} />
      </div>

      {/* Tag */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          {c.tagLabel}
        </span>
        <span style={{
          fontSize: 11,
          color: c.accent,
          fontFamily: "var(--font-mono)",
          background: `${c.glow}`,
          padding: "2px 8px",
          borderRadius: 4,
          border: `1px solid ${c.border}`,
        }}>
          {c.tag}
        </span>
      </div>
    </div>
  )
}