const brewData = {
    "Spanish Latte": { coffee: 40, milk: 40, syrup: 10, foam: 10 },
    "Signature Cafe Americano": { coffee: 90, milk: 0, syrup: 0, foam: 10 },
    "French Vanilla Latte": { coffee: 30, milk: 50, syrup: 15, foam: 5 },
    "Matcha Latte": { coffee: 0, milk: 70, syrup: 10, foam: 20 } // Coffee layer can be green via JS
};

function updateVisualizer(name) {
    const data = brewData[name];
    if (!data) return;

    document.getElementById('viz-name').innerText = name;
    
    // Animate layers
    document.getElementById('layer-foam').style.height = `${data.foam}%`;
    document.getElementById('layer-milk').style.height = `${data.milk + data.coffee + data.syrup}%`;
    document.getElementById('layer-coffee').style.height = `${data.coffee + data.syrup}%`;
    document.getElementById('layer-syrup').style.height = `${data.syrup}%`;

    // Special case for Matcha
    const coffeeLayer = document.getElementById('layer-coffee');
    coffeeLayer.style.backgroundColor = name.includes("Matcha") ? "#86a373" : "#4A3728";
}

// Add event listeners to menu items
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const name = item.querySelector('h3').innerText;
        updateVisualizer(name);
    });
});