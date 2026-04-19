// search.js
function initSearch() {
    const input = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown');

    if (!input || !dropdown) return;

    input.addEventListener('input', () => {
        const query = input.value.toLowerCase().trim();

        if (query.length < 2) {
            dropdown.style.display = 'none';
            return;
        }

        const results = window.allProducts.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );

        let html = '';

        if (results.length === 0) {
            html = `<div class="no-results">Нічого не знайдено за запитом "<strong>${input.value}</strong>"</div>`;
        } else {
            results.forEach(product => {
                html += `
                    <a href="${product.url}" class="search-item">
                        <img src="${product.image}" alt="${product.name}">
                        <div class="search-item-info">
                            <h4>${product.name}</h4>
                            <p class="price">${product.price.toLocaleString('uk-UA')} грн</p>
                            <small>${product.category}</small>
                        </div>
                    </a>
                `;
            });
        }

        dropdown.innerHTML = html;
        dropdown.style.display = 'block';
    });

    // Закривати dropdown при кліку поза ним
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Запускаємо пошук на всіх сторінках
document.addEventListener('DOMContentLoaded', initSearch);