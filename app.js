// ✅ Helper: Show error & auto-clear after 3 seconds
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    element.textContent = message;

    setTimeout(() => {
        element.textContent = '';
    }, 3000);
}

// ✅ Toggle selection: Max 2 items
function toggleSelection(element) {
    const selectedItems = document.querySelectorAll('.gamepass-item.selected');

    if (element.classList.contains('selected')) {
        element.classList.remove('selected');
        clearSelectionError();
    } else {
        if (selectedItems.length >= 2) {
            showError('selection-error', 'You can only select up to 2 items.');
        } else {
            element.classList.add('selected');
            clearSelectionError();
        }
    }
}

// ✅ Clear username error
function clearUsernameError() {
    document.getElementById('username-error').textContent = '';
}

// ✅ Clear selection error
function clearSelectionError() {
    document.getElementById('selection-error').textContent = '';
}

// ✅ Validate and generate
function generateGamepass() {
    const username = document.getElementById('username').value.trim();
    const selectedItems = document.querySelectorAll('.gamepass-item.selected');

    let hasError = false;

    clearUsernameError();
    clearSelectionError();

    if (username.length === 0) {
        showError('username-error', 'Please enter your roblox username');
        hasError = true;
    } else if (username.length < 3) {
        showError('username-error', 'Username could not be found.');
        hasError = true;
    }

    if (selectedItems.length === 0) {
        showError('selection-error', 'Please select at least 1 item');
        hasError = true;
    }

    if (!hasError) {
        showLoadingModal(username);
    }
}

// ✅ Show loading modal
function showLoadingModal(username) {
    document.getElementById('loadingText').textContent = `Looking for ${username}`;
    document.getElementById('loadingModal').style.display = 'block';

    setTimeout(() => {
        document.getElementById('loadingModal').style.display = 'none';
        document.getElementById('verificationModal').style.display = 'block';
    }, 3000);
}

// ✅ Close modal
function closeModal() {
    document.getElementById('verificationModal').style.display = 'none';
    document.getElementById('loadingModal').style.display = 'none';
}

// ✅ Click outside to close verification modal
window.addEventListener('click', function(event) {
    const verificationModal = document.getElementById('verificationModal');
    const loadingModal = document.getElementById('loadingModal');

    if (event.target === verificationModal) {
        closeModal();
    }
    // Do not close loading modal by clicking outside
});

// ✅ Clear username error while typing
document.getElementById('username').addEventListener('input', function() {
    if (this.value.length >= 3) {
        clearUsernameError();
    }
});

// ✅ Support Enter key to submit
document.getElementById('username').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        generateGamepass();
    }
});
