# 🧍 Stickmate

**A calm, ambient desktop companion that lives on your screen.**

Stickmate is a lightweight desktop companion application featuring an animated stickman that responds to your activity. It's designed to provide a gentle presence without interrupting your focus — a quiet digital coworker that you might miss when it's gone.

![Stickmate Demo](https://img.shields.io/badge/Platform-Windows-blue) ![Electron](https://img.shields.io/badge/Built%20with-Electron-47848F?logo=electron) ![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)

---

## ✨ Features

- **🖥️ Always-on-Top Overlay** — Transparent, frameless window that floats above all apps
- **🎭 Animated Stickman** — Smooth animations powered by Framer Motion
- **🧠 FSM-Based Behaviors** — Deterministic state machine drives all behaviors
- **👀 Activity Detection** — Responds to mouse and keyboard activity
- **🚀 Launcher Window** — Easy summon/dismiss companion with a clean UI
- **🌙 Idle Detection** — Stickman reacts when you're away or working
- **🎨 Minimal Design** — Clean, distraction-free aesthetic

---

## 🎯 Philosophy

> **Silence over chatter**  
> **Presence over intelligence**  
> **Determinism over unpredictability**

Stickmate is **not** a chatbot and **not** a productivity manager.  
It's a **quiet digital coworker** designed to be felt, not noticed.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Electron** | Cross-platform desktop framework |
| **React 19** | UI components |
| **TypeScript** | Type-safe development |
| **Framer Motion** | Smooth animations |
| **Vite** | Fast build tool |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/rohaaaaaan/Stickmate.git
cd Stickmate

# Install dependencies
npm install

# Run in development mode
npm run dev
```

### Build

```bash
# Build for production
npm run build

# Package as Windows executable
npm run package
```

---

## 📁 Project Structure

```
Stickmate/
├── electron/           # Electron main process
├── src/
│   ├── components/     # React components (AnimatedStickman, etc.)
│   ├── hooks/          # Custom hooks (useActivityDetector, etc.)
│   ├── state/          # FSM state machine logic
│   ├── context/        # React context providers
│   └── animations/     # Animation definitions
├── public/             # Static assets
└── dist-electron/      # Compiled Electron files
```

---

## 🎮 Stickman States

| State | Trigger | Behavior |
|-------|---------|----------|
| **Idle** | Light activity | Breathing, blinking |
| **Focused** | Continuous typing | Still, calm posture |
| **Playful** | User interaction | Short reaction animation |
| **Sleep** | Long inactivity | Curls up / fades |

---

## 📋 Roadmap

- [x] Desktop overlay with transparent window
- [x] Animated stickman character
- [x] Activity detection
- [x] Launcher window
- [ ] Gentle reminders (water, breaks)
- [ ] Sticky notes feature
- [ ] macOS support

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

---

## 📄 License

This project is open source. Feel free to use and modify as needed.

---

<p align="center">
  <i>"The best compliment isn't 'this is useful' — It's 'I miss it when it's not there.'"</i>
</p>
