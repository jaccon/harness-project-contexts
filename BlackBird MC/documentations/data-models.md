# BlackBird Media Center - Data Models & Storage

BlackBird Media Center uses a lightweight file-based caching database system. It stores the state of RTSP cameras, favorite items, watch history, hidden registries, and credential parameters as JSON documents.

All database files are written to disk synchronously or safely via the `fs-extra` library to guarantee filesystem integrity.

---

## 📂 Web App Caches (`app/src/datacache/`)

This directory houses the primary database layer for the Dockerized application server.

### 1. `favorites.json`
Stores the relative paths of files or directories marked as favorites by the user.

* **Schema**: Array of relative path strings.
* **Example**:
```json
[
  "unnamed.jpg",
  "Series/Andor/Andor.S02E04.1080p.WEB-DL.DUAL.5.1.mkv"
]
```

### 2. `hidden_files.json`
Stores the relative paths of files or directories that are excluded from general scans (such as the default file explorer or library list) and hidden behind the password-protected workspace.

* **Schema**: Array of relative path strings.
* **Example**:
```json
[
  "Backups/JC/Movies/Knock.Knock.2015.1080p.BluRay.x264.YIFY.mp4",
  "Backups/JC",
  "Backups/Arquivos/Cyber"
]
```

### 3. `history.json`
Stores the log of recently played media files, sorted in descending order of activity timestamps.

* **Schema**: Array of Objects, each containing:
  - `file` (string): Relative path to the video or audio file.
  - `playedAt` (number): Unix epoch millisecond timestamp indicating when playback occurred.
* **Example**:
```json
[
  {
    "file": "Movies/Oblivion/Oblivian_Full_Globo.mp4",
    "playedAt": 1782707843075
  },
  {
    "file": "Series/Andor/Andor.S02E02.1080p.WEB-DL.DUAL.5.1.mkv",
    "playedAt": 1781826911108
  }
]
```

### 4. `password.json`
Stores the plain text master passcode required to authenticate and enter the hidden workspace area (`/hidden-area`).

* **Schema**: Object containing `password` string.
* **Example**:
```json
{
  "password": "Hoo9dee3$$"
}
```

### 5. `cameras.json`
Stores the list of active RTSP security camera stream connections configured by the system administrator.

* **Schema**: Array of Objects, each containing:
  - `name` (string): The label for the camera feed.
  - `url` (string): The live RTSP connection URL.
* **Example**:
```json
[
  {
    "name": "Front Door IP Camera",
    "url": "rtsp://admin:pass@192.168.1.50:554/live/ch0"
  }
]
```

---

## 💻 Desktop App Caches (`src/data/`)

### 1. `passwords.json`
The desktop environment maps folder protection differently. When a directory in the file explorer is protected, its path and credential string are stored in this registry.

* **Schema**: Key-value Object mapping path routes to password strings.
* **Example**:
```json
{
  "Movies/Private": "SecretPass123",
  "Backups/Finance": "LedgerSafe99"
}
```
