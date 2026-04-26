# 🛰️ AstroVision — AI-Driven Space Debris Intelligence Platform

> Built for **SPACETHON 2026** at King Fahd University of Petroleum & Minerals (KFUPM)

![AstroVision](https://img.shields.io/badge/AstroVision-v2.0-38bdf8?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## 🌍 Live Demo

**👉 [https://goldenahmad.github.io/AstroVision/](https://goldenahmad.github.io/AstroVision/)**

## 💡 What is AstroVision?

AstroVision is an **AI-powered mission control platform** that monitors space debris in real-time, predicts satellite collisions using deep learning, and helps operators plan avoidance maneuvers — like **air traffic control for outer space**.

### The Problem
- **34,000+** objects orbit Earth, most are dangerous space junk
- Debris travels at **28,000 km/h** — a 1cm piece can destroy a satellite
- The threat is growing **57% in 5 years**

### Our Solution
1. **👁️ DETECT** — Track every object using real TLE/SGP4 orbital mechanics
2. **🧠 PREDICT** — AI models (ViT + U-Net) analyze collision probability
3. **🚀 PROTECT** — Plan and confirm avoidance maneuvers with exact fuel costs

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🌍 **3D Interactive Globe** | Real-time Earth with satellites, tumbling debris objects, and orbital bands |
| ⚠️ **Collision Alerts** | Live proximity warnings with probability and time-to-closest-approach |
| 📊 **Analytics Dashboard** | Debris growth trends, risk distribution, orbit density analysis |
| 🧠 **AI Engine** | Vision Transformer + U-Net pipeline visualization |
| 🚀 **Maneuver Planner** | Multi-step avoidance workflow: Select → Review → Confirm |
| 📡 **Live Telemetry** | Real-time system health monitoring (8 metrics) |
| 🛡️ **Orbital Shield** | Protection status for LEO/MEO/GEO zones |
| 📋 **Debris Catalog** | Searchable database of tracked objects with risk levels |

## 🛠️ Tech Stack

- **Frontend:** React 19 + Vite
- **3D Visualization:** Three.js + React Three Fiber + Drei
- **Orbital Mechanics:** satellite.js (SGP4 propagation)
- **Charts:** Recharts
- **Icons:** Lucide React
- **Design:** Custom CSS with glassmorphism & space-themed aesthetics

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/GoldenAhmad/AstroVision.git
cd AstroVision

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📄 License

MIT License — Built with ❤️ for SPACETHON 2026 at KFUPM
