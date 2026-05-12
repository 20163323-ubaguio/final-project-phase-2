// Initialize tray from storage or empty array
let tray = JSON.parse(localStorage.getItem('elRiconTray')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateTrayBadge();
    setupMenuListeners();
});

// Update the Cart (0) text in the navbar
function updateTrayBadge() {
    const badges = document.querySelectorAll('#cart-count, .nav-links a[href="cart.html"]');
    badges.forEach(badge => {
        if (badge.id === 'cart-count') {
            badge.innerText = tray.length;
        } else {
            badge.innerText = `Cart (${tray.length})`;
        }
    });
}

// Setup "+" buttons on the menu page
function setupMenuListeners() {
    const addButtons = document.querySelectorAll('.btn-add');
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-item');
            const item = {
                id: Date.now() + Math.random(),
                name: card.querySelector('h3').innerText,
                price: parseFloat(card.querySelector('.item-price').innerText.replace('₱', '')),
                image: card.querySelector('img').src
            };
            addToTray(item);
        });
    });
}

function addToTray(item) {
    tray.push(item);
    localStorage.setItem('elRiconTray', JSON.stringify(tray));
    updateTrayBadge();
    
    // Show the "Added to tray" toast
    const toast = document.getElementById('cart-toast');
    if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    }
}