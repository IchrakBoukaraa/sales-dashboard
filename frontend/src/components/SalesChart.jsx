import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer,
  Cell, CartesianGrid
} from "recharts"
import { useState } from "react"

const BLUE = "#3b82f6"
const BLUE_DIM = "#1e3a5f"

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: "var(--bg-elevated)",
      border: "1px solid var(--border-soft)",
      borderRadius: 10,
      padding: "10px 14px",
      boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
      backdropFilter: "blur(12px)",
    }}>
      <div style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)", letterSpacing: "0.06em", marginBottom: 6 }}>
        {label}
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.5px" }}>
        ${payload[0].value.toLocaleString()}
      </div>
      <div style={{ fontSize: 10, color: BLUE, fontFamily: "var(--font-mono)", marginTop: 4 }}>
        ↑ revenue
      </div>
    </div>
  )
}

export default function SalesChart({ data }) {
  const [mode, setMode] = useState("bar")
  const max = Math.max(...data.map(d => d.revenue))
  const total = data.reduce((a, d) => a + d.revenue, 0)
  const growth = data.length >= 2
    ? (((data[data.length - 1].revenue - data[0].revenue) / data[0].revenue) * 100).toFixed(1)
    : "0.0"

  return (
    <div className="card" style={{ padding: "1.5rem" }}>
      {/* Card header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
        <div>
          <div style={label}>Monthly Sales</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "var(--text-primary)", letterSpacing: "-0.5px", marginTop: 6 }}>
            ${total.toLocaleString()}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
            <span style={{ fontSize: 11, color: "#10b981", fontFamily: "var(--font-mono)" }}>↑ {growth}%</span>
            <span style={{ fontSize: 11, color: "var(--text-dim)" }}>vs previous period</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["bar", "area"].map(m => (
            <button
              key={m}
              onClick={() => setMode(m)}
              style={{
                background: mode === m ? "var(--bg-elevated)" : "transparent",
                border: `1px solid ${mode === m ? "var(--border-soft)" : "transparent"}`,
                borderRadius: 6,
                padding: "4px 10px",
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                color: mode === m ? "var(--text-secondary)" : "var(--text-dim)",
                cursor: "pointer",
                transition: "all 0.2s ease",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              {m === "bar" ? "⬛ Bar" : "〰 Area"}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={220}>
        {mode === "bar" ? (
          <BarChart data={data} barCategoryGap="35%" margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              axisLine={false} tickLine={false}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)", radius: 4 }} />
            <Bar dataKey="revenue" radius={[5, 5, 0, 0]}>
              {data.map((d, i) => (
                <Cell
                  key={i}
                  fill={d.revenue === max ? BLUE : BLUE_DIM}
                  opacity={d.revenue === max ? 1 : 0.6}
                />
              ))}
            </Bar>
          </BarChart>
        ) : (
          <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={BLUE} stopOpacity={0.3} />
                <stop offset="95%" stopColor={BLUE} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "var(--text-muted)", fontFamily: "var(--font-mono)" }}
              axisLine={false} tickLine={false}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: BLUE, strokeWidth: 1, strokeDasharray: "4 2" }} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={BLUE}
              strokeWidth={2}
              fill="url(#areaGrad)"
              dot={false}
              activeDot={{ r: 5, fill: BLUE, stroke: "var(--bg-card)", strokeWidth: 2 }}
            />
          </AreaChart>
        )}
      </ResponsiveContainer>

      {/* Legend dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--border-subtle)" }}>
        {data.map((d, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: d.revenue === max ? BLUE : "var(--bg-elevated)", border: `1px solid ${d.revenue === max ? BLUE : "var(--border-soft)"}` }} />
            <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: d.revenue === max ? "var(--text-secondary)" : "var(--text-dim)" }}>
              {d.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const label = {
  fontSize: 10,
  fontFamily: "var(--font-mono)",
  fontWeight: 500,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--text-muted)",
}