const axios = require("axios");
const si = require("systeminformation");

const API_URL = "http://localhost:3001/api/readings";
const DEVICE_ID = "pc-01";

async function send(metric, value) {
  await axios.post(API_URL, {
    device_id: DEVICE_ID,
    metric,
    value: Number(value),
    created_at: new Date().toISOString(),
  });
}

async function collectAndSend() {
  try {
    const load = await si.currentLoad(); // CPU
    const mem = await si.mem();          // RAM
    const fs = await si.fsSize();        // Discos

    const cpu = load.currentLoad; // %
    const ram = (mem.used / mem.total) * 100; // %

    let disk = null;
    if (Array.isArray(fs) && fs.length > 0) {
      const main = fs.sort((a, b) => (b.size || 0) - (a.size || 0))[0];
      disk = main.use; // %
    }

    await send("cpu", cpu);
    await send("ram", ram);
    if (disk !== null) await send("disk", disk);

    console.log("OK:", {
      cpu: cpu.toFixed(2),
      ram: ram.toFixed(2),
      disk: disk !== null ? disk.toFixed(2) : "n/a",
    });
  } catch (err) {
    console.error("Erro:", err.message);
  }
}

setInterval(collectAndSend, 2000);
collectAndSend();
