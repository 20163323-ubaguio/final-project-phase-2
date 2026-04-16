let count = 0;
const cartCountElement = document.getElementById('cart-count');
const toast = document.getElementById('cart-toast');
const addButtons = document.querySelectorAll('.btn-add');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        // 1. Update the number
        count++;
        cartCountElement.innerText = count;

        // 2. Add 'bump' animation to the cart badge
        cartCountElement.classList.add('bump');
        setTimeout(() => cartCountElement.classList.remove('bump'), 200);

        // 3. Show the indicator toast
        toast.classList.add('show');
        
        // 4. Hide it after 2 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    });
});

// Existing filter function
function filterMenu(category) {
    const items = document.querySelectorAll('.menu-item');
    const buttons = document.querySelectorAll('.tab-link');

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    items.forEach(item => {
        if (category === 'all' || item.classList.contains(category)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}

