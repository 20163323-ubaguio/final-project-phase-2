let cart = JSON.parse(localStorage.getItem('elRiconCart')) || [];

        document.addEventListener('DOMContentLoaded', () => {
            updateCartCount();
            setupMenuButtons();
        });

        function setupMenuButtons() {
            const addButtons = document.querySelectorAll('.btn-add');
            
            addButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemElement = e.target.closest('.menu-item');
                    const name = itemElement.querySelector('h5').innerText;
                    const priceText = itemElement.querySelector('.item-price').innerText;
                    const price = parseFloat(priceText.replace('₱', ''));

                    addToCart(name, price);
                    showToast(`${name} added to tray`);
                });
            });
        }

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

        function saveCart() {
            localStorage.setItem('elRiconCart', JSON.stringify(cart));
        }

        function updateCartCount() {
            const countLabel = document.getElementById('cart-count');
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            if (countLabel) countLabel.innerText = totalItems;
        }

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