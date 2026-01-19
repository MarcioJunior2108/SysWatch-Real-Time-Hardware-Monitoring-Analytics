# 🖥️ SysWatch — Real-Time Hardware Monitoring & Analytics

SysWatch is a real-time hardware monitoring system that collects system telemetry data, stores it in a database, and displays live metrics through an interactive dashboard.

The project simulates an IoT monitoring architecture using a local PC as the data source, with future scalability to microcontrollers such as ESP32.

---

## 🚀 Features

- ✅ Real-time monitoring of:
  - CPU usage (%)
  - RAM usage (%)
  - Disk usage (%)
- ✅ Local telemetry agent (data collector)
- ✅ REST API for data ingestion
- ✅ SQLite database for persistence
- ✅ Live dashboard with animated thermometer-style gauges
- ✅ Auto-refresh every second

---

## 🧠 Computer Science Concepts Applied

This project applies several core CS concepts:

- Client–Server Architecture
- Distributed Systems (Agent → API → Database → Dashboard)
- Operating Systems telemetry
- Data collection and persistence
- RESTful API design
- Real-time data visualization
- Basic data analysis and monitoring patterns

---

## 🏗️ Architecture

[PC Agent]
│
│ HTTP POST (telemetry)
▼
[Node.js API - Express]
│
│ INSERT
▼
[SQLite Database]
│
│ HTTP GET
▼
[React Dashboard - Vite]



---

## 🛠️ Technologies Used

### Backend
- Node.js
- Express
- SQLite
- CORS

### Agent
- Node.js
- systeminformation (hardware metrics)
- Axios

### Frontend
- React (Vite)
- Axios
- Custom animated UI components

---

## ▶️ How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/MarcioJunior2108/SysWatch-Real-Time-Hardware-Monitoring-Analytics.git
cd SysWatch-Real-Time-Hardware-Monitoring-Analytics


2. Backend + Agent
cd iot-energia-backend
npm install
node server.js


In another terminal:

node agent.js


API will run on:

http://localhost:3001

3. Frontend Dashboard
cd ../iot-dashboard
npm install
npm run dev


Open in browser:

http://localhost:5173

📊 Dashboard Preview

Real-time animated thermometers showing system resource usage.

(You can add screenshots here later)

🔮 Future Improvements

🔧 ESP32 / Arduino sensor integration

📈 Historical charts and trends

🚨 Alert system for abnormal usage

☁️ Cloud deployment

🔐 Authentication for multiple devices

📱 Mobile-friendly layout

👨‍💻 Author

Márcio Oliveira
Computer Science Student & Full Stack Developer
Brazil 🇧🇷

GitHub: https://github.com/MarcioJunior2108

📜 License

This project is for educational and portfolio purposes.


---

# ✅ COMO ADICIONAR NO GITHUB

Depois de criar o `README.md`:

```powershell
git add README.md
git commit -m "docs: add professional README"
git push


Atualiza o GitHub e o README vai aparecer na página principal do projeto 😍🔥
