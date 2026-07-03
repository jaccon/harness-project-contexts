// SweetAlert2 for creating folders
document.getElementById('createFolderBtn').addEventListener('click', () => {
    Swal.fire({
        title: 'Create New Folder',
        html: `
            <div class="space-y-4 text-left">
                <div>
                    <label class="block text-xs text-gray-400 mb-1">Folder Name</label>
                    <input id="swal-input-name" class="w-full bg-neutral-800 text-white border-neutral-700 rounded-md p-2 focus:ring-1 focus:ring-amber-500 outline-none" placeholder="Enter folder name">
                </div>
                <div>
                    <label class="block text-xs text-gray-400 mb-1">Password (Optional)</label>
                    <input id="swal-input-pass" type="password" class="w-full bg-neutral-800 text-white border-neutral-700 rounded-md p-2 focus:ring-1 focus:ring-amber-500 outline-none" placeholder="Leave empty for no password">
                </div>
            </div>
        `,
        showCancelButton: true,
        confirmButtonText: 'Create',
        cancelButtonText: 'Cancel',
        background: '#171717',
        color: '#ffffff',
        confirmButtonColor: '#e5a93b',
        cancelButtonColor: '#4b5563',
        preConfirm: () => {
            const name = document.getElementById('swal-input-name').value;
            const password = document.getElementById('swal-input-pass').value;
            if (!name) {
                Swal.showValidationMessage('You need to enter a name!');
                return false;
            }
            return { name, password };
        },
        customClass: {
            popup: 'rounded-xl shadow-2xl border border-neutral-800',
            title: 'text-xl font-bold'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = '/create-dir';
            form.innerHTML = `
                <input type="hidden" name="dirName" value="${result.value.name}">
                <input type="hidden" name="password" value="${result.value.password || ''}">
                <input type="hidden" name="path" value="${new URLSearchParams(window.location.search).get('path') || ''}">
            `;
            document.body.appendChild(form);
            form.submit();
        }
    });
});

// Interceptor for protected folders
document.addEventListener('click', (e) => {
    const folderLink = e.target.closest('a[data-protected="true"]');
    if (folderLink) {
        e.preventDefault();
        const targetPath = folderLink.getAttribute('href').split('?path=')[1];

        Swal.fire({
            title: 'Folder Protected',
            text: 'Please enter the password to access this folder:',
            input: 'password',
            inputAttributes: {
                autocapitalize: 'off',
                autocorrect: 'off'
            },
            showCancelButton: true,
            confirmButtonText: 'Enter Password',
            background: '#171717',
            color: '#ffffff',
            confirmButtonColor: '#e5a93b',
            customClass: {
                popup: 'rounded-xl shadow-2xl border border-neutral-800',
                confirmButton: 'rounded-full px-6 py-2'
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const form = document.createElement('form');
                form.method = 'POST';
                form.action = '/verify-password';
                form.innerHTML = `
                    <input type="hidden" name="path" value="${targetPath}">
                    <input type="hidden" name="password" value="${result.value}">
                `;
                document.body.appendChild(form);
                form.submit();
            }
        });
    }
});

// Chunk upload
const fileInput = document.getElementById('fileInput');
const uploadFilesBtn = document.getElementById('uploadFilesBtn');
const CHUNK_SIZE = 5 * 1024 * 1024; // 5MB por chunk

if (uploadFilesBtn) {
    uploadFilesBtn.addEventListener('click', async () => {
        const files = fileInput.files;
        if (!files.length) {
            Swal.fire({
                title: 'Attention!',
                text: 'Select at least one file.',
                icon: 'warning',
                background: '#171717',
                color: '#ffffff',
                confirmButtonColor: '#e5a93b'
            });
            return;
        }

        const currentPath = document.getElementById('currentPath').value;
        const uploadPromises = [];

        for (const file of files) {
            const totalChunks = Math.ceil(file.size / CHUNK_SIZE);

            Swal.fire({
                title: `Uploading ${file.name}`,
                text: 'Please wait...',
                allowOutsideClick: false,
                background: '#171717',
                color: '#ffffff',
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            const uploadPromise = (async () => {
                for (let i = 0; i < totalChunks; i++) {
                    const start = i * CHUNK_SIZE;
                    const end = Math.min(start + CHUNK_SIZE, file.size);
                    const chunk = file.slice(start, end);

                    const url = `/upload-chunk?chunkIndex=${i}&totalChunks=${totalChunks}&fileName=${encodeURIComponent(file.name)}&currentPath=${encodeURIComponent(currentPath)}`;

                    try {
                        const response = await fetch(url, {
                            method: 'POST',
                            body: chunk,
                            headers: {
                                'Content-Type': 'application/octet-stream'
                            }
                        });

                        const result = await response.json();
                        if (!result.success) throw new Error(result.error);

                        if (i + 1 === totalChunks) {
                            Swal.fire({
                                title: 'Success!',
                                text: `${file.name} uploaded successfully!`,
                                icon: 'success',
                                background: '#171717',
                                color: '#ffffff',
                                confirmButtonColor: '#e5a93b'
                            }).then(() => {
                                window.location.reload();
                            });
                        }
                    } catch (error) {
                        Swal.fire({
                            title: 'Error!',
                            text: `Failed to upload ${file.name}: ${error.message}`,
                            icon: 'error',
                            background: '#171717',
                            color: '#ffffff',
                            confirmButtonColor: '#e5a93b'
                        });
                        console.error('Erro no chunk', i, error);
                        break;
                    }
                }
            })();

            uploadPromises.push(uploadPromise);
        }

        await Promise.all(uploadPromises);

        fileInput.value = ''; 
        if (typeof window.closeUploadModal === 'function') {
            window.closeUploadModal();
        } else {
            document.getElementById('uploadModal').classList.add('hidden');
        }
    });
}

// Global Search Modal Triggers
window.openSearchModal = function() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; 
        setTimeout(() => {
            const input = document.getElementById('plexSearchInput');
            if (input) {
                input.value = '';
                input.dispatchEvent(new Event('input'));
                input.focus();
            }
        }, 150);
    }
};

window.closeSearchModal = function() {
    const modal = document.getElementById('searchModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = ''; 
    }
};

// Plex Search & Virtual Keyboard Ribbon Logic (Inside Modal)
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('plexSearchInput');
    const keyboard = document.getElementById('plexKeyboard');
    const modalItems = document.querySelectorAll('.plex-modal-result-item');
    const gridHeaderTitle = document.getElementById('modalResultsTitle');
    const defaultGridTitle = gridHeaderTitle ? gridHeaderTitle.textContent : 'Media Library';

    if (!searchInput) return;

    // Helper to perform the search filtering inside the modal
    function filterMedia(query) {
        const cleanQuery = query.toLowerCase().trim();
        let matchCount = 0;

        // Filter Modal Result Items
        modalItems.forEach(item => {
            const title = item.getAttribute('data-title').toLowerCase();
            if (title.includes(cleanQuery)) {
                item.style.display = 'flex';
                item.style.opacity = '1';
                matchCount++;
            } else {
                item.style.display = 'none';
                item.style.opacity = '0';
            }
        });

        // Update Title and show "No Results" message
        if (gridHeaderTitle) {
            if (cleanQuery === '') {
                gridHeaderTitle.textContent = defaultGridTitle;
                const alertMsg = document.getElementById('plex-no-results-alert');
                if (alertMsg) alertMsg.remove();
            } else {
                gridHeaderTitle.textContent = `Search Results for "${query}"`;
                
                let alertMsg = document.getElementById('plex-no-results-alert');
                if (matchCount === 0) {
                    if (!alertMsg) {
                        alertMsg = document.createElement('div');
                        alertMsg.id = 'plex-no-results-alert';
                        alertMsg.className = 'w-full text-center py-8 text-gray-500 text-sm font-medium';
                        alertMsg.innerHTML = `<i class="bi bi-search-heart text-3xl block mb-2 text-amber-500/50"></i>No matches found.`;
                        
                        const listContainer = document.getElementById('modalResultsList');
                        if (listContainer) listContainer.after(alertMsg);
                    }
                } else {
                    if (alertMsg) alertMsg.remove();
                }
            }
        }
    }

    // Physical Keyboard Input listener
    searchInput.addEventListener('input', (e) => {
        filterMedia(e.target.value);
    });

    // Virtual Keyboard Actions
    let isNumeric = false;
    const alphaKeys = ['a','b','c','d','e','f','g','h','i','j','k','l','m','n','o','p','q','r','s','t','u','v','w','x','y','z'];
    const numericKeys = ['1','2','3','4','5','6','7','8','9','0','-','_','.','+','@','!'];

    if (keyboard) {
        keyboard.addEventListener('click', (e) => {
            const btn = e.target.closest('.plex-key');
            if (!btn) return;

            const action = btn.getAttribute('data-action');
            const char = btn.getAttribute('data-char');

            if (char) {
                searchInput.value += char;
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            } else if (action === 'space') {
                searchInput.value += ' ';
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            } else if (action === 'backspace') {
                searchInput.value = searchInput.value.slice(0, -1);
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            } else if (action === 'toggle-chars') {
                isNumeric = !isNumeric;
                btn.textContent = isNumeric ? 'ABC' : '123';
                
                const charButtons = keyboard.querySelectorAll('.char-key');
                const targetKeys = isNumeric ? numericKeys : alphaKeys;
                
                charButtons.forEach((button, index) => {
                    if (index < targetKeys.length) {
                        button.textContent = targetKeys[index];
                        button.setAttribute('data-char', targetKeys[index]);
                        button.style.display = 'inline-flex';
                    } else {
                        button.style.display = 'none';
                        button.removeAttribute('data-char');
                    }
                });
                searchInput.focus();
            }
        });
    }

    // Settings Button Click Action
    const settingsBtn = document.getElementById('plexSettingsBtn');
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            Swal.fire({
                title: 'Search Settings',
                html: `
                    <div class="text-left space-y-4 py-2">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold">Enable Real-Time Search</span>
                            <div class="form-check form-switch m-0">
                                <input class="form-check-input bg-amber-500 border-none" type="checkbox" role="switch" checked disabled style="cursor: default;">
                            </div>
                        </div>
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-semibold">Fuzzy Match Titles</span>
                            <div class="form-check form-switch m-0">
                                <input class="form-check-input bg-amber-500 border-none" type="checkbox" role="switch" checked disabled style="cursor: default;">
                            </div>
                        </div>
                        <div class="flex items-center justify-between text-neutral-450">
                            <span class="text-sm font-semibold">Prioritize High-Definition Video</span>
                            <div class="form-check form-switch m-0">
                                <input class="form-check-input" type="checkbox" role="switch">
                            </div>
                        </div>
                    </div>
                `,
                background: '#171717',
                color: '#ffffff',
                confirmButtonColor: '#e5a93b',
                confirmButtonText: 'Save Settings',
                customClass: {
                    popup: 'rounded-xl shadow-2xl border border-neutral-800'
                }
            });
        });
    }
});

console.log("File manager loaded!");
