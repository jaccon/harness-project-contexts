# BlackBird Media Center - Project Overview

BlackBird Media Center is a lightweight, responsive, and robust personal media center designed to serve local video, audio, and image libraries directly to web browsers and desktop containers. It is designed to be highly portable, running seamlessly on local systems as an Electron application or deployed across a home network via Docker.

---

## 🌟 Key Features

### 📂 File Management & Explorer
- **Dual Visual Modes**: Switch between Grid and List views on the fly.
- **Dynamic File Explorer**: Browse folders recursively, create directories, and delete folders or individual media files.
- **Large File Support**: Chunks-based upload mechanism that breaks files down into 50MB parts to ensure reliability even for multi-gigabyte files.

### 🎥 Comprehensive Media Engine
- **Built-in HTML5 Video Player**: Modern video interface featuring custom controls.
- **On-the-Fly Video Transcoding**: MKV files and other formats using unsupported codecs are automatically transcoded to HLS (HTTP Live Streaming) or optimized MP4 containers on demand using FFmpeg.
- **Image Galleries**: Built-in Lightbox2 viewer for photos and image folders.
- **Audio Streamer**: Support for local MP3 and other audio file formats.

### 🔒 Access Control & Security
- **Path Protection**: Set password requirements for directories using JSON configurations.
- **Password-Secured Hidden Area**: Hide sensitive folders and files from the main explorer, making them accessible only via a dedicated, passcode-protected dashboard.

### 📹 IP Camera Monitoring
- **RTSP Dashboard**: Manage and watch live RTSP IP camera streams directly from the web interface.
- **Stream Transmuxing**: Converts RTSP stream outputs to client-friendly formats.

### 📊 Utility & Usability
- **Storage Metrics**: Real-time feedback on total files count and storage disk usage in the header.
- **Mobile Integration**: Generates a dynamic QR Code in the interface to allow smartphones and tablets on the same network to quickly scan and open the interface.
- **Modern User Interface**: Responsive design built with EJS templates, styled with Tailwind CSS, and using SweetAlert2 for rich modal interactions.

---

## 🔄 Deployment Configurations

The project contains two distinct application scopes:

### 1. Web Application (`app/` module)
* **Goal**: Provide a full-featured multi-user web media hub hosted on a server or NAS.
* **Backend**: Express server (`app/src/server.js`) equipped with `fluent-ffmpeg` for real-time video transcoding and RTSP camera streams.
* **Storage**: Data caching (favorites, camera logs, watch history, hidden directories) stored under `app/src/datacache/` as JSON files.
* **Deployment**: Packaged using Docker. Configured via `app/docker-compose.yml` to run inside a Node 18 container and auto-install dependencies.

### 2. Desktop Wrapper (Root module)
* **Goal**: Run a lightweight local media browser on a desktop.
* **Integration**: An Electron shell wrapper (`main.js`) that boots the desktop frame and handles IPC (Inter-Process Communication) dialogs such as open-folder dialogs.
* **Backend**: Express server (`src/server.js`) that serves a simplified version of the explorer UI and stores password parameters under `src/data/passwords.json`.
* **Deployment**: Locally built and packaged using `electron-builder`.
