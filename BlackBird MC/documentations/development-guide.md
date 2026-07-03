# BlackBird Media Center - Development & Setup Guide

This document describes the prerequisites, installation steps, configuration values, and execution commands required to run and test BlackBird Media Center on your local development machine or deploy it to a server.

---

## 📋 Prerequisites

Before starting, ensure your system meets the following software requirements:

* **Node.js**: Version 18.x or higher (LTS recommended)
* **NPM**: Version 9.x or higher
* **Docker & Docker Compose**: (Required only for the Dockerized Web environment)
* **FFmpeg**: (Optional for local development; packaged inside Docker via `ffmpeg-static` and `@ffprobe-installer/ffprobe`)

---

## 🐳 Web Application Setup (Docker Mode)

This is the recommended deployment method for home servers, NAS devices, or network hosting.

### 1. Configuration
Open `app/docker-compose.yml` and adjust the variables and volume mounts:

```yaml
services:
  sgix1_node:
    image: node:18
    container_name: sgix1_node
    ports:
      - "5555:5555" # [Host Port] : [Container Port]
    volumes:
      - ./src:/usr/src/app
      - /usr/src/app/node_modules
      # You can mount an external directory containing your actual movies/photos here:
      # - /path/to/my/movies:/usr/src/app/public/shared
    environment:
      - NODE_ENV=production
      - PORT=5555
      - SHARED_DIR=public/shared
```

### 2. Startup
Run the startup script from the `app/` directory:
```bash
cd app
bash start.sh
```
This executes:
```bash
docker-compose --project-name="sgixmediacenter" up -d
```
The server will boot, automatically run `npm install` inside the container to compile native modules, and listen on the configured port (default: `http://localhost:5555`).

### 3. Termination
To stop and tear down the container environment:
```bash
cd app
bash stop.sh
```

---

## 💻 Desktop Application Setup (Local Mode)

If you wish to run the Electron-wrapped application or develop features locally without Docker.

### 1. Installation
In the project root, install developer tooling (such as PostCSS and Tailwind compilers):
```bash
npm install
```

Then install the application server dependencies:
```bash
cd src
npm install
```

### 2. Running the App
From the root directory, execute:
```bash
npm run electron
```
This launches the Electron container (`main.js`) which runs `src/server.js` on `http://localhost:5555` and opens a standalone browser window.

To run only the Express backend server with hot-reloading (without Electron):
```bash
cd src
npm run dev
```

### 3. Building for Distribution
To build a production executable installer for macOS, Windows, or Linux:
```bash
cd src
npm run build
```
This runs `electron-builder` and generates ready-to-run installation binaries inside the `src/dist/` directory.

---

## ⚙️ Environment Configurations

The application reads the following environment variables (which can be declared in a `.env` file inside the respective `src/` directory):

| Variable | Description | Default (Desktop) | Default (Docker Web) |
| :--- | :--- | :--- | :--- |
| `PORT` | The port the Express application server binds to. | `5555` | `5555` |
| `SHARED_DIR` | Relative path to the folder where media files are scanned. | `shared` | `public/shared` |
| `HIDDEN_PASSWORD` | The master passcode for unlocking the hidden workspace area. | N/A | `1234` |
