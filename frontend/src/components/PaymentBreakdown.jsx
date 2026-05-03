import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import { useEffect, useRef } from "react"

const PALETTE = [
  { color: "#3b82f6", bg: "rgba(59,130,246,0.08)", border: "rgba(59,130,246,0.2)", glow: "rgba(59,130,246,0.4)" },
  { color: "#10b981", bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.2)", glow: "rgba(16,185,129,0.4)" },
  { color: "#f59e0b", bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.2)", glow: "rgba(245,158,11,0.4)" },
]

const ICONS = {
  "Ewallet":     <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>,
  "Cash":        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  "Credit card": <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0]
  const idx = payload[0].payload.idx
  const p = PALETTE[idx] || PALETTE[0]
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: `1px solid ${p.border}`,
      borderRadius: 10,
      padding: "10px 14px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
    }}>
      <div style={{ fontSize: 11, color: p.color, fontFamily: "var(--font-mono)", marginBottom: 4 }}>{name}</div>
      <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>${value.toLocaleString()}</div>
    </div>
  )
}

export default function PaymentBreakdown({ data }) {
  const total = data.reduce((a, p) => a + p.revenue, 0)
  const enriched = data.map((p, i) => ({ ...p, idx: i, pct: ((p.revenue / total) * 100).toFixed(1) }))

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      {/* Header */}
      <div style={{ marginBottom: "1.25rem" }}>
        <div style={sectionLabel}>Payment Methods</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.5px", marginTop: 6 }}>
          ${total.toLocaleString()}
        </div>
        <div style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginTop: 2 }}>
          total revenue
        </div>
      </div>

      {/* Donut + legend */}
      <div className="payment-breakdown-flex">
        {/* Donut */}
        <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={enriched}
                cx="50%"
                cy="50%"
                innerRadius={42}
                outerRadius={62}
                dataKey="revenue"
                nameKey="method"
                paddingAngle={3}
                strokeWidth={0}
              >
                {enriched.map((_, i) => (
                  <Cell key={i} fill={PALETTE[i]?.color || "#3b82f6"} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.5px" }}>
              {enriched.length}
            </span>
            <span style={{ fontSize: 9, fontFamily: "var(--font-mono)", color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              methods
            </span>
          </div>
        </div>

        {/* Legend items */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {enriched.map((p, i) => (
            <PaymentRow key={p.method} item={p} palette={PALETTE[i] || PALETTE[0]} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </div>
  )
}

function PaymentRow({ item, palette: pal, delay }) {
  const ref = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    if (!barRef.current) return
    const timer = setTimeout(() => {
      if (barRef.current) barRef.current.style.width = `${item.pct}%`
    }, delay * 1000 + 200)
    return () => clearTimeout(timer)
  }, [item.pct, delay])

  const handleEnter = () => {
    if (ref.current) ref.current.style.background = "var(--bg-hover)"
  }
  const handleLeave = () => {
    if (ref.current) ref.current.style.background = "transparent"
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        borderRadius: 8,
        padding: "6px 8px",
        transition: "background 0.2s ease",
        animation: `fadeInUp 0.4s ease ${delay}s both`,
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: 6 }}>
        {/* Icon */}
        <div style={{
          width: 26, height: 26,
          borderRadius: 7,
          background: pal.bg,
          border: `1px solid ${pal.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: pal.color,
          flexShrink: 0,
        }}>
          {ICONS[item.method] || ICONS["Cash"]}
        </div>

        <span style={{ flex: 1, fontSize: 12, color: "var(--text-secondary)", fontWeight: 400 }}>
          {item.method}
        </span>

        <span style={{ fontSize: 13, fontFamily: "var(--font-mono)", fontWeight: 600, color: pal.color }}>
          {item.pct}%
        </span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "var(--bg-elevated)", borderRadius: 3, overflow: "hidden" }}>
        <div
          ref={barRef}
          style={{
            height: "100%",
            width: 0,
            background: `linear-gradient(90deg, ${pal.color}, ${pal.color}99)`,
            borderRadius: 3,
            boxShadow: `0 0 6px ${pal.glow}`,
            transition: "width 0.9s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
      </div>
    </div>
  )
}

const sectionLabel = {
  fontSize: 10,
  fontFamily: "var(--font-mono)",
  fontWeight: 500,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--text-muted)",
}