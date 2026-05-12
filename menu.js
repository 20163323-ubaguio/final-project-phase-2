// Initialize cart from localStorage or empty array
let cart = JSON.parse(localStorage.getItem('elRiconCart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    setupMenuButtons();
});

// 1. Setup Menu "Add" Buttons
function setupMenuButtons() {
    const addButtons = document.querySelectorAll('.btn-add');
    
    addButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Get data from the clicked item
            const itemElement = e.target.closest('.menu-item');
            const name = itemElement.querySelector('h3').innerText;
            const priceText = itemElement.querySelector('.item-price').innerText;
            const price = parseFloat(priceText.replace('₱', ''));

            addToCart(name, price);
            showToast(`${name} added to tray`);
        });
    });
}

// 2. Add Item to Cart Array
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }

    saveCart();
    updateCartCount();
}

// 3. Save to Local Storage (Persistence)
function saveCart() {
    localStorage.setItem('elRiconCart', JSON.stringify(cart));
}

// 4. Update Nav/Floating Cart Count
function updateCartCount() {
    const counts = document.querySelectorAll('#cart-count, #cart-count-nav');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    counts.forEach(el => {
        if (el) el.innerText = totalItems;
    });
}

// 5. Toast Notification Logic
function showToast(message) {
    const toast = document.getElementById('cart-toast');
    if (toast) {
        toast.innerText = message;
        toast.style.display = 'block';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2500);
    }
}