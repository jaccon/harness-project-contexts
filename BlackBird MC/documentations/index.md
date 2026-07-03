# BlackBird Media Center Documentation Index

Welcome to the official developer and administrator documentation for the **BlackBird Media Center** application.

BlackBird Media Center is a lightweight, responsive, and robust media center platform built with Node.js and Express. It exists in two primary modes: a **Dockerized Web Application** with advanced capabilities (like RTSP camera streaming, on-the-fly transcoding, and user access lists) and an **Electron-wrapped Desktop client**.

---

## 📚 Documentation Modules

Use the links below to explore the detailed technical guides for the platform:

1. **[Project Overview](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/project-overview.md)**
   Understand the high-level goals of BlackBird Media Center, its key features, core technologies, and the distinction between the Web (Docker) and Desktop (Electron) versions.

2. **[Architecture Design](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/architecture.md)**
   Explore the system's design patterns, including the video transcoding architecture, database/caching design, file upload mechanism, and Electron IPC bridging.

3. **[Source Tree Analysis](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/source-tree-analysis.md)**
   Navigate the folder structure of the repository, including annotations of critical files and entry points.

4. **[Development & Setup Guide](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/development-guide.md)**
   Learn how to set up, run, and deploy the application using either Docker Compose or local Node.js.

5. **[API Contracts](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/api-contracts.md)**
   Review the Express API endpoints, query parameters, payloads, and response formats.

6. **[Data Models & Storage](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/data-models.md)**
   Inspect the structure of the JSON file-based database schemas used for favorites, watch history, RTSP camera configs, and password lists.

---

## 🛠️ Technology Stack at a Glance

* **Backend:** Node.js, Express, fs-extra, cookie-parser
* **Media Engine:** FFmpeg & FFprobe (transcoding MKV to MP4/HLS streams via `fluent-ffmpeg` and `ffmpeg-static`)
* **Frontend:** EJS Templates, Tailwind CSS, Bootstrap Icons, SweetAlert2, Lightbox2, QRCode.js
* **Wrapper:** Electron & Electron Builder (for the desktop environment)
* **Infrastructure:** Docker & Docker Compose
