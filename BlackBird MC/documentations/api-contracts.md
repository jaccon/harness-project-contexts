# BlackBird Media Center - API Contracts

This document contains a comprehensive index of the Express endpoints, REST paths, and payload contracts for the advanced **Web Module (`app/src/server.js`)** server.

---

## 📂 File Explorer & Operations

### 1. File Explorer
* **Path**: `GET /explorer`
* **Query Parameters**:
  - `path` (string, optional): Folder subdirectory path relative to the shared media root.
* **Response**: Renders `explorer.ejs` containing files list, folders list, current path, and metadata.

### 2. Large File Upload (Chunked)
* **Path**: `POST /upload-chunk`
* **Headers / Queries**:
  - `fileid` (string, required): A unique session ID generated for this file upload.
  - `chunkindex` (number, required): The 0-based index of this specific chunk.
  - `totalchunks` (number, required): Total number of segments expected.
  - `filename` (string, required): The target filename to write.
* **Payload**: Raw binary chunk stream (`limit: 50mb`).
* **Response**:
  - `200 OK` with JSON: `{"success": true, "message": "Chunk salvado com sucesso"}`
  - If it is the final chunk: `{"success": true, "message": "Arquivo completo salvo com sucesso"}`

### 3. Create Directory
* **Path**: `POST /create-dir`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `dirName` (string, required): Name of the folder to create.
  - `currentPath` (string, optional): Relative parent directory.
* **Response**: Redirects (`302`) back to `/explorer?path=[currentPath]`.

### 4. Delete File
* **Path**: `POST /delete-file`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `filePath` (string, required): Relative path of the file to remove.
* **Response**: Redirects (`302`) back to `/explorer`.

### 5. Delete Directory
* **Path**: `POST /delete-dir`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `dirPath` (string, required): Relative path of the directory to remove.
* **Response**: Redirects (`302`) back to `/explorer`.

---

## 📹 RTSP IP Cameras

### 1. Cameras Dashboard
* **Path**: `GET /cameras`
* **Response**: Renders `cameras.ejs` containing lists of saved cameras.

### 2. Add Camera
* **Path**: `POST /rtsp-cams/add`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `name` (string, required): Custom camera label.
  - `url` (string, required): The RTSP stream address (`rtsp://...`).
* **Response**: Redirects (`302`) back to `/cameras`.

### 3. Delete Camera
* **Path**: `POST /rtsp-cams/delete/:index`
* **Response**: Redirects (`302`) back to `/cameras`.

---

## ⭐ Favorites & Hiding Files

### 1. Favorites Panel
* **Path**: `GET /favorites`
* **Response**: Renders `favorites.ejs` displaying all items saved in `favorites.json`.

### 2. Toggle Favorite
* **Path**: `POST /favorites/toggle`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `filePath` (string, required): The relative path of the file/folder to favorite.
* **Response**: JSON: `{"success": true, "isFavorite": true|false}`

### 3. Toggle Hiding Registry
* **Path**: `POST /hide/toggle`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `filePath` (string, required): File or folder relative path.
* **Response**: JSON: `{"success": true, "isHidden": true|false}`

---

## 🔐 Hidden Workspace

### 1. View Hidden Area
* **Path**: `GET /hidden-area`
* **Cookies checked**: `hidden_area_authenticated` (must match correct password hash).
* **Response**:
  - If authenticated: Renders `hidden_area.ejs` containing files list.
  - If not: Redirects to login prompt.

### 2. Hidden Area Authentication
* **Path**: `POST /hidden-area/auth`
* **Content Type**: `application/x-www-form-urlencoded`
* **Parameters**:
  - `password` (string, required): The password.
* **Response**: Sets authorization cookie and redirects back to `/hidden-area`.

---

## 🎥 Media Playback & Transcoding

### 1. Native Video Play Route
* **Path**: `GET /play`
* **Query Parameters**:
  - `path` (string, required): Relative path to the video file.
* **Response**: Renders `play.ejs` which dynamically chooses whether to use native streaming (`/stream-video`) or dynamic HLS transcoding (`/stream-hls`).

### 2. HLS Transcoding Stream
* **Path**: `GET /stream-hls`
* **Query Parameters**:
  - `path` (string, required): Path to the video file to stream.
* **Response**: Returns the live-updated `.m3u8` playlist file.

### 3. HLS Stream Keepalive
* **Path**: `POST /stream-hls/heartbeat`
* **Parameters**:
  - `path` (string, required): Path to the video file being played.
* **Response**: JSON: `{"status": "ok"}`. Resets the inactivity timeout clock for the HLS converter process.

### 4. Direct Media Stream
* **Path**: `GET /stream-video`
* **Query Parameters**:
  - `path` (string, required): Path to the media file.
* **Response**: Direct raw binary stream with support for standard HTTP partial content (`Range` header).

### 5. Optimize Video (Background Conversion)
* **Path**: `GET /optimize-video`
* **Query Parameters**:
  - `path` (string, required): Target video file path.
* **Response**: JSON: `{"status": "success", "message": "Otimização iniciada"}`.

### 6. Conversion to MP4
* **Path**: `POST /convert-to-mp4`
* **Parameters**:
  - `path` (string, required): Target video path.
* **Response**: JSON: `{"status": "success"}`.
