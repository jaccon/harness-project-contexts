# BlackBird Media Center

BlackBird Media Center is a lightweight, responsive, and robust media center platform built with Node.js and Express. It enables users to browse, upload, stream, and manage their media libraries (movies, TV shows, music, and images) directly from any web browser or through a native desktop container.

---

## 🌟 Key Features

* **🎥 Advanced Transcoding Pipeline**: Automatically detects video codecs and transcodes incompatible formats (e.g. MKV) into HLS (HTTP Live Streaming) segments or optimized web-compatible MP4 files on the fly.
* **📂 Chunked Upload System**: Splices large video files (up to several gigabytes) into 50MB sequential chunks on the client-side to ensure failure-tolerant uploads.
* **🔒 Secured Spaces**: Lock folder paths or access a hidden area protected by a passcode registry.
* **📹 Live RTSP Camera Hub**: Monitor network security cameras with live RTSP transmuxed feeds on a dedicated stream dashboard.
* **⭐ Favorites & Watch History**: Keep track of played media sessions and curate favorites lists.
* **📱 Mobile QR Pairing**: Scan a generated QR code on the desktop interface to instantly open the browser player on a phone or tablet.

---

## 📦 Deployment Modules

BlackBird Media Center contains two distinct setups depending on your target device and requirements:

### 1. Web Application (`app/` module)
Designed to run on home servers, NAS devices, or cloud environments.
* **Engine**: Node 18 Express with fluent-ffmpeg + ffmpeg-static.
* **Database**: Lightweight JSON file caches stored in `app/src/datacache/`.
* **Deployment**: Run using Docker Compose. Mount external media folders directly to share movies across your local network.

### 2. Desktop Client (Root module)
Designed to run locally on a personal computer.
* **Engine**: Node Express served inside an Electron container window.
* **Integrations**: Uses native OS file and directory dialogue wrappers via Electron IPC.
* **Deployment**: Compile and distribute platform-native binaries using `electron-builder`.

---

## 🚀 Quick Start

### Option A: Run the Dockerized Web App (Recommended)
1. **Configure**: Open [app/docker-compose.yml](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/app/docker-compose.yml) and specify your media path or custom ports:
   ```yaml
   volumes:
     - ./src:/usr/src/app
     - /path/to/my/movies:/usr/src/app/public/shared # Mount media here
   ```
2. **Startup**: Run the launch script inside `app/`:
   ```bash
   cd app
   bash start.sh
   ```
3. **Shutdown**: Run the termination script:
   ```bash
   bash stop.sh
   ```

### Option B: Run the Desktop Client Locally
1. Install compiler tools in the project root:
   ```bash
   npm install
   ```
2. Install application dependencies:
   ```bash
   cd src
   npm install
   ```
3. Boot the Electron shell window:
   ```bash
   cd ..
   npm run electron
   ```

---

## ⚙️ Environment Configurations

Declare these variables in your environment or in a `.env` file to customize application behavior:

| Parameter | Purpose | Default |
| :--- | :--- | :--- |
| `PORT` | Local network listener port. | `5555` |
| `SHARED_DIR` | Relative location to index media assets. | `public/shared` |
| `HIDDEN_PASSWORD` | Master password to unlock the hidden area. | `1234` |

---

## 📚 Detailed Documentation

For deep-dive descriptions, API routers, and development guides, refer to the **[Documentation Index](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/index.md)**:

* **[Project Overview](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/project-overview.md)**: Features, technology stack, and module comparison.
* **[System Architecture](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/architecture.md)**: Detailed diagrams of the HLS transcoding sequence, upload loop, and desktop IPC bridge.
* **[Source Tree Analysis](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/source-tree-analysis.md)**: Repository layouts and folder structure maps.
* **[Development & Setup Guide](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/development-guide.md)**: Step-by-step local launch, building, and docker compose runs.
* **[API Contracts](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/api-contracts.md)**: Query arguments, bodies, and statuses for Express routes.
* **[Data Models & Storage](file:///Users/jaccon/Documents/Lab/BlackBird%20MC/documentations/data-models.md)**: JSON database models for playlists, favorites, cameras, and histories.
