import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Thermometer from "./components/Thermometer";

const API = "http://localhost:3001";

function pickLatestMetric(rows, metric) {
  const found = rows.find((r) => r.metric === metric);
  return found ? Number(found.value) : 0;
}

export default function App() {
  const [data, setData] = useState([]);
  const [status, setStatus] = useState("Carregando...");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await axios.get(`${API}/api/readings/latest?limit=80`);
        if (!alive) return;
        setData(res.data.data || []);
        setStatus("OK");
      } catch (err) {
        setStatus("Erro ao conectar na API (confira se o backend está rodando)");
      }
    }

    load();
    const id = setInterval(load, 1000); // atualiza 1s
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  // A API retorna DESC (últimos primeiro). Usamos find no array já ordenado.
  const cpu = useMemo(() => pickLatestMetric(data, "cpu"), [data]);
  const ram = useMemo(() => pickLatestMetric(data, "ram"), [data]);
  const disk = useMemo(() => pickLatestMetric(data, "disk"), [data]);

  return (
    <div style={styles.page}>
      <div style={styles.bgGlow} />

      <header style={styles.header}>
        <h1 style={styles.title}>Monitor de Hardware (Tempo Real)</h1>
        <p style={styles.sub}>
          Status: <b>{status}</b> • Fonte: API local
        </p>
      </header>

      <main style={styles.grid}>
        <Thermometer label="CPU" value={cpu} unit="%" />
        <Thermometer label="RAM" value={ram} unit="%" />
        <Thermometer label="DISK" value={disk} unit="%" />
      </main>

      <footer style={styles.footer}>
        Dica: abre um jogo ou várias abas e vê o termômetro subir 😄
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #1b1f3a, #070815 60%)",
    color: "white",
    padding: "28px 18px",
    fontFamily: "Inter, system-ui, Arial",
    position: "relative",
    overflow: "hidden",
  },
  bgGlow: {
    position: "absolute",
    inset: -200,
    background:
      "radial-gradient(circle at 20% 20%, rgba(140,120,255,0.25), transparent 35%), radial-gradient(circle at 80% 30%, rgba(61,220,151,0.18), transparent 35%), radial-gradient(circle at 60% 80%, rgba(255,176,32,0.14), transparent 40%)",
    filter: "blur(20px)",
    pointerEvents: "none",
  },
  header: { position: "relative", maxWidth: 1100, margin: "0 auto 20px" },
  title: { margin: 0, fontSize: 28, letterSpacing: 0.2 },
  sub: { margin: "6px 0 0", opacity: 0.75 },
  grid: {
    position: "relative",
    maxWidth: 1100,
    margin: "24px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 18,
  },
  footer: { position: "relative", maxWidth: 1100, margin: "26px auto 0", opacity: 0.7, fontSize: 13 },
};
