require('dotenv').config(); // Load variables from .env
const express = require('express');
const fs = require('fs-extra');
const path = require('path');
const cookieParser = require('cookie-parser');
const app = express();

// Default values
const SHARED_DIR = process.env.SHARED_DIR || 'shared';
const PORT = parseInt(process.env.PORT, 10) || 5555;

// EJS template engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use('/shared', express.static(path.join(__dirname, SHARED_DIR)));
app.use(express.json());
app.use(cookieParser());

const PASSWORDS_FILE = path.join(__dirname, 'data', 'passwords.json');

function getPasswords() {
    try {
        if (!fs.existsSync(PASSWORDS_FILE)) return {};
        return fs.readJsonSync(PASSWORDS_FILE);
    } catch (e) { return {}; }
}

function savePassword(targetPath, password) {
    const passwords = getPasswords();
    passwords[targetPath] = password;
    fs.ensureDirSync(path.dirname(PASSWORDS_FILE));
    fs.writeJsonSync(PASSWORDS_FILE, passwords);
}

function getProtectedPath(checkPath) {
    const passwords = getPasswords();
    if (!checkPath) return null;
    const parts = checkPath.split('/').filter(p => p);
    let current = '';
    for (const part of parts) {
        current = current ? `${current}/${part}` : part;
        if (passwords[current]) return current;
    }
    return null;
}

// Function to list files and directories
function getDirContents(dirPath) {
    const fullPath = path.join(__dirname, SHARED_DIR, dirPath || '');
    if (!fs.existsSync(fullPath)) return [];

    const contents = fs.readdirSync(fullPath, { withFileTypes: true });
    const files = contents
        .filter(item => item.isFile())
        .map(item => {
            const stats = fs.statSync(path.join(fullPath, item.name));
            return { name: item.name, isFile: true, size: stats.size, mtime: stats.mtime };
        });

    const passwords = getPasswords();
    const dirs = contents
        .filter(item => item.isDirectory())
        .map(item => {
            const stats = fs.statSync(path.join(fullPath, item.name));
            const itemPath = dirPath ? `${dirPath}/${item.name}` : item.name;
            return {
                name: item.name,
                isFile: false,
                mtime: stats.birthtime || stats.mtime,
                protected: !!passwords[itemPath]
            };
        });

    return [...dirs, ...files];
}

// Main route
app.get('/', (req, res) => {
    const currentPath = req.query.path || '';

    // Check if the current path or any parent is protected
    const protectedParent = getProtectedPath(currentPath);
    if (protectedParent) {
        const passwords = getPasswords();
        const correctPass = passwords[protectedParent];
        const userPass = req.cookies[`folder_auth_${protectedParent.replace(/\//g, '_')}`];

        if (userPass !== correctPass) {
            return res.render('index', {
                contents: [],
                currentPath,
                passwordRequired: true,
                protectedPath: protectedParent
            });
        }
    }

    const contents = getDirContents(currentPath);
    res.render('index', {
        contents,
        currentPath,
        passwordRequired: false,
        error: req.query.error
    });
});

// Route to view/play a file
app.get('/view', (req, res) => {
    const currentPath = req.query.path || '';
    const fileName = req.query.file;
    if (!fileName) {
        return res.redirect('/');
    }

    const relFilePath = currentPath ? `${currentPath}/${fileName}` : fileName;
    const extension = fileName.split('.').pop().toLowerCase();

    let mediaType = 'other';
    if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(extension)) {
        mediaType = 'image';
    } else if (['mp4', 'webm', 'ogg', 'mov', 'avi', 'mkv'].includes(extension)) {
        mediaType = 'video';
    } else if (['mp3', 'wav', 'm4a'].includes(extension)) {
        mediaType = 'audio';
    }

    res.render('play', {
        currentPath,
        fileName,
        fileUrl: `/shared/${relFilePath}`,
        mediaType,
        extension
    });
});

// Route to verify folder password
app.post('/verify-password', express.urlencoded({ extended: true }), (req, res) => {
    const { path: targetPath, password, fullPath } = req.body;
    const passwords = getPasswords();

    if (passwords[targetPath] && passwords[targetPath] === password) {
        // Set cookie and redirect back
        res.cookie(`folder_auth_${targetPath.replace(/\//g, '_')}`, password, { maxAge: 24 * 60 * 60 * 1000 }); // 24h
        res.redirect(`/?path=${fullPath || targetPath}`);
    } else {
        res.redirect(`/?path=${fullPath || targetPath}&error=wrong_password`);
    }
});

// Chunk upload route
app.post('/upload-chunk', express.raw({ type: '*/*', limit: '50mb' }), async (req, res) => {
    const { chunkIndex, totalChunks, fileName, currentPath } = req.query;
    const tempDir = path.join(__dirname, process.env.SHARED_DIR, 'temp', fileName);
    const chunkPath = path.join(tempDir, `chunk-${chunkIndex}`);
    const finalPath = path.join(__dirname, process.env.SHARED_DIR, currentPath || '', fileName);

    try {
        await fs.ensureDir(tempDir);
        await fs.writeFile(chunkPath, req.body);

        if (parseInt(chunkIndex) + 1 === parseInt(totalChunks)) {
            await fs.ensureDir(path.dirname(finalPath));
            const writeStream = fs.createWriteStream(finalPath);

            for (let i = 0; i < totalChunks; i++) {
                const chunkFile = path.join(tempDir, `chunk-${i}`);
                const chunkData = await fs.readFile(chunkFile);
                writeStream.write(chunkData);
                await fs.remove(chunkFile);
            }
            writeStream.end();

            await fs.remove(tempDir);
            res.json({ success: true, message: 'Upload complete!' });
        } else {
            res.json({ success: true, message: `Chunk ${chunkIndex} received` });
        }
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ success: false, error: 'Error processing chunk' });
    }
});

// Create directory route
app.post('/create-dir', express.urlencoded({ extended: true }), (req, res) => {
    const { dirName, password, path: currentPath = '' } = req.body;
    const newDirPath = path.join(__dirname, process.env.SHARED_DIR, currentPath, dirName);
    const relPath = currentPath ? `${currentPath}/${dirName}` : dirName;

    fs.ensureDirSync(newDirPath);
    if (password) {
        savePassword(relPath, password);
    }
    res.redirect(`/?path=${currentPath}`);
});

// System status route
app.get('/status', async (req, res) => {
    try {
        const sharedPath = path.join(__dirname, SHARED_DIR);

        let fileCount = 0;
        let dirCount = 0;
        let totalSize = 0;

        // Recursive function to count files and directories
        function scanDirectory(dirPath) {
            const items = fs.readdirSync(dirPath, { withFileTypes: true });

            for (const item of items) {
                const fullPath = path.join(dirPath, item.name);

                if (item.isDirectory()) {
                    dirCount++;
                    scanDirectory(fullPath); // Recursion
                } else if (item.isFile()) {
                    fileCount++;
                    const stats = fs.statSync(fullPath);
                    totalSize += stats.size;
                }
            }
        }

        // Start scan
        if (fs.existsSync(sharedPath)) {
            scanDirectory(sharedPath);
        }

        // Format bytes to readable string
        const formatSize = (bytes) => {
            if (bytes === 0) return '0 Bytes';
            const k = 1024;
            const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
            const i = Math.floor(Math.log(bytes) / Math.log(k));
            return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
        };

        res.json({
            success: true,
            files: fileCount,
            directories: dirCount,
            totalSize: totalSize,
            formattedSize: formatSize(totalSize)
        });
    } catch (error) {
        console.error('Error getting status:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete file route
app.post('/delete-file', express.urlencoded({ extended: true }), (req, res) => {
    const fileName = req.body.file;
    const currentPath = req.body.path || '';
    const filePath = path.join(__dirname, process.env.SHARED_DIR, currentPath, fileName);
    if (fs.existsSync(filePath)) {
        fs.removeSync(filePath);
    }
    res.redirect(`/?path=${currentPath}`);
});

// Delete directory route
app.post('/delete-dir', express.urlencoded({ extended: true }), (req, res) => {
    const dirName = req.body.dir;
    const currentPath = req.body.path || '';
    const dirPath = path.join(__dirname, process.env.SHARED_DIR, currentPath, dirName);
    if (fs.existsSync(dirPath)) {
        fs.removeSync(dirPath);
    }
    res.redirect(`/?path=${currentPath}`);
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});