# BlackBird Media Center - Source Tree Analysis

This document describes the directory structures of both the **Desktop Wrapper (Root module)** and the **Web Application (`app/` module)** of the BlackBird Media Center application, highlighting critical directories, entrance scripts, templates, assets, and caching folders.

---

## 📂 Root Module (Desktop / Electron Client)

The root folder serves as the container for the desktop distribution, packaged using Electron.

```text
├── main.js                  # Electron application entry point
├── package.json             # Root NPM manifest (manages PostCSS/Tailwind dependencies)
├── postcss.config.js        # PostCSS configuration file
├── tailwind.config.js       # Tailwind CSS design system configuration
├── docker-compose.yml       # Basic container layout mapping src/ to port 5555
├── start.sh                 # Script to launch the docker-compose environment locally
├── stop.sh                  # Script to terminate the docker-compose environment
├── documentations/          # Folder housing detailed developer markdown docs
│   ├── index.md             # Landing page linking all sub-documents
│   ├── project-overview.md  # General features and versions rundown
│   ├── architecture.md      # Transcoding flow, caching logic, and chunk uploads
│   ├── source-tree-analysis.md # This document
│   ├── development-guide.md # Launch, configuration, and build guide
│   ├── api-contracts.md     # Route descriptions, parameters, and statuses
│   └── data-models.md       # JSON cache registry layout schemas
│
└── src/                     # Electron server source code
    ├── main.js              # Entrypoint file for desktop server logic
    ├── server.js            # Express server (basic explorer, chunked uploads, and passwords)
    ├── package.json         # Backend dependencies (express, electron, electron-builder)
    ├── data/
    │   └── passwords.json   # Directory security entries database
    ├── shared/              # Mock media folders containing test videos, photos, and music
    ├── public/              # Static files served directly
    │   ├── css/             # Styled layouts (tailwind.css, dark-bootstrap.css)
    │   ├── images/          # Application branding (logos, graphics)
    │   └── js/              # Client-side scripts (explorer event bindings)
    └── views/               # EJS layout views
        ├── header.ejs       # Common header block containing stats
        ├── nav.ejs          # Navigation controls
        ├── index.ejs        # Explorer template interface
        ├── play.ejs         # Basic HTML5 video player template
        └── favorites.ejs    # Favorites explorer view template
```

---

## 📂 Web Application Module (`app/` folder)

The `app/` directory houses the advanced version, optimized for deployment on network servers, Docker environments, or NAS devices.

```text
app/
├── docker-compose.yml       # Production Compose file (installs node modules, maps volumes, binds port 5555)
├── start.sh                 # Docker container startup script
├── stop.sh                  # Docker container termination script
├── README.md                # Fast setup checklist
│
└── src/                     # Web Application source code
    ├── server.js            # Advanced Express server (FFmpeg transcoding, RTSP, hidden areas)
    ├── package.json         # Web dependencies (fluent-ffmpeg, ffmpeg-static, ffprobe-installer, bootstrap)
    ├── datacache/           # Storage caches (JSON database files)
    │   ├── cameras.json     # Saved RTSP IP camera definitions
    │   ├── favorites.json   # Favorited items array
    │   ├── history.json     # Watch history log details
    │   ├── hidden_files.json# Registry of directories/files hidden behind passcode
    │   └── password.json    # Hashed passcode string configuration for the hidden area
    │
    ├── scripts/
    │   └── clean_llm_output.py # Utility script for processing output logs
    │
    ├── public/              # Static files served directly
    │   ├── hls/             # Destination folder for real-time HLS video segments (.m3u8, .ts)
    │   ├── css/             # Bootstrap CSS sheets, bootstrap-icons, lightbox.min.css
    │   ├── js/              # Frontend libraries (bootstrap.bundle, qrcode, sweetalert2, lightbox)
    │   └── images/          # Platform logos and styling elements
    │
    └── views/               # Rich views layer
        ├── dashboard.ejs    # Main statistics panel (total files, history, disk logs)
        ├── library.ejs      # Categorized media library viewer
        ├── cameras.ejs      # RTSP live cameras monitoring panel
        ├── favorites.ejs    # Favorited files list interface
        ├── hidden_auth.ejs  # Password prompt gate for hidden workspace
        ├── hidden_area.ejs  # Viewer panel for hidden media items
        ├── play.ejs         # Advanced media player (supports native HLS stream playing)
        ├── prompt.ejs       # Custom alerts and credential input forms
        ├── index.ejs        # Core grid/list explorer interface
        ├── header.ejs       # Common top dashboard header
        └── nav.ejs          # Sidebar navigation layout
```

---

## 🔑 Crucial Entry Points and Folders

1. **`app/src/server.js` (Web Server)**: The core brain of the advanced application. Orchestrates transcode processes, media indexing, and security policies.
2. **`main.js` (Root Directory)**: Coordinates window boundaries and desktop hooks for Electron users.
3. **`app/src/datacache/`**: Serves as the system database folder. It contains 5 key database cache registries.
4. **`app/src/public/hls/`**: A volatile directory. Used to buffer HLS streams from live video conversions. Files generated here are automatically swept on video exit.
5. **`src/shared/` & `app/src/public/shared/`**: Default mount directories for media files (movies, images, albums).
