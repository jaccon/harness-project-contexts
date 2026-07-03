# BlackBird Media Center - System Architecture

BlackBird Media Center uses a modern Model-View-Controller inspired architecture, serving dynamic EJS templates from a Node.js Express server. It supports two execution environments: a localized Electron desktop application and a Docker-deployed web server.

---

## 🏗️ Structural Overview

```mermaid
graph TD
    subgraph Client Layer
        Browser[Web Browser / Mobile Client]
        ElectronWin[Electron Desktop Window]
    end

    subgraph Desktop Environment (Root Module)
        ElectronMain[Electron Main Process: main.js]
        IPC[IPC Bridge: open-folder-dialog]
        ExpressBasic[Basic Express Server: src/server.js]
        DiskPasswords[Password JSON: src/data/passwords.json]
    end

    subgraph Web Environment (app Module)
        ExpressAdvanced[Advanced Express Server: app/src/server.js]
        FFmpeg[FFmpeg / FFprobe Engine]
        Datacache[(JSON Caches: app/src/datacache/)]
    end

    subgraph Media Storage
        SharedDir[Shared Media Directory]
    end

    %% Client connections
    Browser -->|HTTP requests| ExpressAdvanced
    ElectronWin -->|IPC Calls| ElectronMain
    ElectronWin -->|HTTP requests| ExpressBasic
    ElectronMain -.->|Spawns / Controls| ExpressBasic

    %% Component interactions
    ExpressBasic -->|Reads/Writes| DiskPasswords
    ExpressBasic -->|Reads/Writes| SharedDir

    ExpressAdvanced -->|Reads/Writes| Datacache
    ExpressAdvanced -->|Reads/Writes| SharedDir
    ExpressAdvanced -->|Controls processes| FFmpeg
```

---

## 📺 Video Transcoding Pipeline (HLS)

One of the most complex subsystems of the **Web Module** is the on-the-fly HLS (HTTP Live Streaming) transcoder. This component allows high-definition MKV files or unsupported audio/video formats to be streamed on browsers that do not support native playback.

### Dynamic Transcoding Sequence
1. **Request**: The client requests playback of a media file via `/play?path=...`.
2. **Format Inspection**: The server invokes `ffprobe` to inspect the video and audio codecs.
   - If the file is web-compatible (e.g. H264 video with AAC audio in an MP4 container), it streams the file directly via `/stream-video` using HTTP range requests.
   - If the format is incompatible (e.g. MKV container, HEVC or DTS audio), it initiates the HLS pipeline.
3. **Spawning FFmpeg**: The server spawns a `fluent-ffmpeg` process that writes `.m3u8` playlists and `.ts` video chunks into `app/src/public/hls/`.
4. **Heartbeat Loop**: The player webpage sends a heartbeat request to `/stream-hls/heartbeat` every **10 seconds**.
5. **Autocleanup**: If the server does not receive a heartbeat for a specific video process within a timeout (default 30 seconds), it kills the corresponding `ffmpeg` process and deletes the generated HLS files from disk to prevent storage leaks and CPU saturation.

```mermaid
sequenceDiagram
    participant Client as Web Browser
    participant Express as Express Server
    participant FFmpeg as FFmpeg / FFprobe

    Client->>Express: GET /play?path=my_video.mkv
    Express->>FFmpeg: ffprobe my_video.mkv
    FFmpeg-->>Express: Returns codecs (e.g., HEVC, DTS)
    Express-->>Client: Renders player.ejs with /stream-hls source
    
    par HLS Generation
        Express->>FFmpeg: Spawns transcoding to HLS (.m3u8 / .ts chunks)
        FFmpeg->>Express: Writes chunks to public/hls/
    and Heartbeat Loop
        loop Every 10 seconds
            Client->>Express: POST /stream-hls/heartbeat
        end
    end

    Note over Client,Express: User closes the player tab (No more heartbeats)
    Express->>Express: Heartbeat timeout exceeded (30s)
    Express->>FFmpeg: Terminate ffmpeg process
    Express->>Express: Delete public/hls/ files
```

---

## 📦 Chunked Upload System

To bypass body-parser limits and avoid server memory crashes when uploading heavy 4K movies or full TV show seasons, BlackBird Media Center implements a custom chunked upload framework.

1. **Splitting (Client-side)**: The file is sliced into 50MB chunks using the Javascript `Blob.slice()` API.
2. **Chunk Transmission**: Each chunk is sent sequentially to `/upload-chunk` with query/header parameters:
   - `fileId` (unique identifier generated per upload session)
   - `chunkIndex` (0-indexed current chunk)
   - `totalChunks` (total number of partitions)
   - `fileName` (final output name)
3. **Staging (Server-side)**: The server writes each chunk as a separate temporary file in a workspace folder.
4. **Reassembly**: Once `chunkIndex === totalChunks - 1`, the server streams and appends all chunk parts together into the final destination directory in order, subsequently deleting the temporary chunks.

---

## 🔐 Access Protection Architecture

The application handles security through simple local password layers:
* **Directory Password**: Stored in `passwords.json` or `password.json`. When a directory path matches a protected route, the server blocks rendering and sets a cookie (`folder_auth_[safe_path]`). Subsequent requests check the cookie values before serving file trees.
* **Hidden Area**: Sensitive directories can be added to the hidden registry (`hidden_files.json`). Files cataloged here are filtered out from all responses in `/explorer` or `/videos` routes. Access to these files requires visiting `/hidden-area` and entering the passcode, which decrypts a cookie enabling the hidden area view.

---

## 💾 Storage & Data Caching

To keep setup trivial and run on constrained devices (like a Raspberry Pi), the system uses a **file-based cache** database. All schemas are stored as JSON files under `app/src/datacache/` (web) or `src/data/` (desktop). Read and write operations use synchronous or safe file locks with the `fs-extra` library to guarantee integrity during concurrency.
