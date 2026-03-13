// Opens the pop-up
function openModal(modalId) {
    document.getElementById(modalId).style.display = "block";
}

// Closes the pop-up
function closeModal(modalId) {
    document.getElementById(modalId).style.display = "none";
}

// Optional: Close if user clicks outside the white box
window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = "none";
    }
}