import { useEffect, useRef } from "react"

const PALETTE = [
  { color: "#3b82f6", glow: "rgba(59,130,246,0.2)",  bg: "rgba(59,130,246,0.08)"  },
  { color: "#10b981", glow: "rgba(16,185,129,0.2)",  bg: "rgba(16,185,129,0.08)"  },
  { color: "#f59e0b", glow: "rgba(245,158,11,0.2)",  bg: "rgba(245,158,11,0.08)"  },
  { color: "#8b5cf6", glow: "rgba(139,92,246,0.2)",  bg: "rgba(139,92,246,0.08)"  },
  { color: "#f43f5e", glow: "rgba(244,63,94,0.2)",   bg: "rgba(244,63,94,0.08)"   },
  { color: "#06b6d4", glow: "rgba(6,182,212,0.2)",   bg: "rgba(6,182,212,0.08)"   },
]

function AnimatedBar({ pct, color, delay }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    const timer = setTimeout(() => {
      if (ref.current) ref.current.style.width = `${pct}%`
    }, delay * 1000 + 100)
    return () => clearTimeout(timer)
  }, [pct, delay])

  return (
    <div style={{ flex: 1, height: 4, background: "var(--bg-elevated)", borderRadius: 4, overflow: "hidden" }}>
      <div
        ref={ref}
        style={{
          height: "100%",
          width: 0,
          background: `linear-gradient(90deg, ${color}, ${color}cc)`,
          borderRadius: 4,
          boxShadow: `0 0 8px ${color}80`,
          transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
    </div>
  )
}

export default function TopProducts({ data }) {
  const max = data[0]?.revenue || 1

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
        <div style={sectionLabel}>Products — Revenue Share</div>
        <div style={{
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          color: "var(--text-dim)",
          background: "var(--bg-elevated)",
          border: "1px solid var(--border-subtle)",
          borderRadius: 6,
          padding: "2px 8px",
        }}>
          TOP {data.length}
        </div>
      </div>

      {/* Product rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
        {data.map((p, i) => {
          const { color, glow, bg } = PALETTE[i] || PALETTE[0]
          const pct = ((p.revenue / max) * 100).toFixed(1)
          const shortName = p.product.split(" ").slice(0, 3).join(" ")
          const isTop = i === 0

          return (
            <ProductRow
              key={p.product}
              rank={i + 1}
              name={shortName}
              revenue={p.revenue}
              pct={pct}
              color={color}
              glow={glow}
              bg={bg}
              isTop={isTop}
              delay={i * 0.07}
            />
          )
        })}
      </div>
    </div>
  )
}

function ProductRow({ rank, name, revenue, pct, color, glow, bg, isTop, delay }) {
  const ref = useRef(null)

  const handleEnter = () => {
    if (!ref.current) return
    ref.current.style.background = "var(--bg-hover)"
    ref.current.style.borderColor = `${color}40`
  }
  const handleLeave = () => {
    if (!ref.current) return
    ref.current.style.background = "transparent"
    ref.current.style.borderColor = "transparent"
  }

  return (
    <div
      ref={ref}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        padding: "0.625rem 0.625rem",
        borderRadius: 8,
        border: "1px solid transparent",
        transition: "background 0.2s ease, border-color 0.2s ease",
        animation: `fadeInUp 0.4s ease ${delay}s both`,
        cursor: "default",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
        {/* Rank */}
        <div style={{
          fontSize: 9,
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          color: isTop ? color : "var(--text-dim)",
          width: 20,
          textAlign: "center",
          lineHeight: 1,
        }}>
          {isTop ? "★" : String(rank).padStart(2, "0")}
        </div>

        {/* Color dot */}
        <div style={{
          width: 8, height: 8,
          borderRadius: "50%",
          background: color,
          boxShadow: `0 0 8px ${glow}`,
          flexShrink: 0,
        }} />

        {/* Product name */}
        <div style={{
          flex: 1,
          fontSize: 12,
          color: isTop ? "var(--text-primary)" : "var(--text-secondary)",
          fontWeight: isTop ? 500 : 400,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}>
          {name}
        </div>

        {/* Revenue */}
        <div style={{
          fontSize: 12,
          fontFamily: "var(--font-mono)",
          fontWeight: 500,
          color: isTop ? color : "var(--text-muted)",
          minWidth: 70,
          textAlign: "right",
        }}>
          ${revenue.toLocaleString()}
        </div>

        {/* Pct badge */}
        <div style={{
          fontSize: 10,
          fontFamily: "var(--font-mono)",
          color: color,
          background: bg,
          padding: "2px 6px",
          borderRadius: 4,
          minWidth: 42,
          textAlign: "center",
        }}>
          {pct}%
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ paddingLeft: 28 }}>
        <AnimatedBar pct={pct} color={color} delay={delay} />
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