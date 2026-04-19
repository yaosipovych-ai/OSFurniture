// ========== cart.js - Загальний кошик для всього сайту ==========

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Основна функція додавання товару
function addToCart(productData) {
    const quantity = parseInt(document.getElementById('quantity').value) || 1;

    const product = {
        id: productData.id,
        name: productData.name,
        price: productData.price,
        oldPrice: productData.oldPrice || productData.price,
        quantity: quantity,
        color: productData.color || "default",
        image: document.getElementById('mainProductImage') ? 
               document.getElementById('mainProductImage').src : productData.image
    };

    // Перевіряємо, чи вже є такий товар з таким кольором
    const existingIndex = cart.findIndex(item => 
        item.id === product.id && item.color === product.color
    );

    if (existingIndex !== -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    showAddedNotification(product.name, quantity);
    updateCartCount();
}

// Гарне сповіщення
function showAddedNotification(productName, quantity) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 20px; right: 20px; background: #27ae60; color: white;
        padding: 15px 25px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.25);
        z-index: 10000; font-weight: 500; display: flex; align-items: center; gap: 12px;
    `;
    notification.innerHTML = `✅ Додано до кошика!<br><strong>${productName}</strong> — ${quantity} шт.`;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transition = 'all 0.4s';
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(-20px)';
        setTimeout(() => notification.remove(), 500);
    }, 2800);
}

// Оновлення кількості в хедері
function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    let badge = document.getElementById('cart-count');
    
    if (!badge) {
        const cartLink = document.querySelector('.cart-icon');
        if (cartLink) {
            badge = document.createElement('span');
            badge.id = 'cart-count';
            cartLink.style.position = 'relative';
            cartLink.appendChild(badge);
        }
    }
    if (badge) badge.textContent = total > 99 ? '99+' : total;
}

// Ініціалізація при завантаженні
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});