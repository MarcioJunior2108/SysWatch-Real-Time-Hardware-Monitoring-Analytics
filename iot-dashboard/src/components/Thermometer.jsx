import React from "react";

export default function Thermometer({ label, value = 0, unit = "%", max = 100 }) {
  const v = Math.max(0, Math.min(value, max));
  const pct = (v / max) * 100;

  // cor muda conforme valor (suave)
  const color =
    pct >= 85 ? "#ff4d4d" : pct >= 60 ? "#ffb020" : "#3ddc97";

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <span style={styles.label}>{label}</span>
        <span style={styles.value}>
          {v.toFixed(1)}
          {unit}
        </span>
      </div>

      <div style={styles.thermoWrap}>
        <div style={styles.tube}>
          <div
            style={{
              ...styles.fill,
              height: `${pct}%`,
              background: `linear-gradient(180deg, ${color}, ${color}CC)`,
            }}
          />
        </div>

        <div style={styles.scale}>
          {[100, 75, 50, 25, 0].map((n) => (
            <div key={n} style={styles.tickRow}>
              <span style={styles.tickText}>{n}</span>
              <span style={styles.tickLine} />
            </div>
          ))}
        </div>
      </div>

      <div style={styles.footer}>
        Atualizando em tempo real…
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 16,
    padding: 16,
    width: 280,
    backdropFilter: "blur(10px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 },
  label: { fontSize: 14, opacity: 0.85 },
  value: { fontSize: 22, fontWeight: 700 },
  thermoWrap: { display: "flex", gap: 14, alignItems: "stretch" },
  tube: {
    position: "relative",
    width: 46,
    height: 220,
    borderRadius: 999,
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.16)",
    overflow: "hidden",
  },
  fill: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderRadius: 999,
    transition: "height 250ms ease",
  },
  scale: { display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "4px 0" },
  tickRow: { display: "flex", alignItems: "center", gap: 10 },
  tickText: { width: 26, fontSize: 12, opacity: 0.75 },
  tickLine: { height: 1, background: "rgba(255,255,255,0.18)", flex: 1 },
  footer: { marginTop: 12, fontSize: 12, opacity: 0.65 },
};
