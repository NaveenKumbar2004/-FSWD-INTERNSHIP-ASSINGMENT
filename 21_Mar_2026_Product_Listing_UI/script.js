// Sample product data
const products = [
    {
        id: 1,
        name: 'MacBook Pro 14"',
        brand: 'Apple',
        category: 'laptops',
        price: 1999,
        rating: 4.8,
        image: 'https://via.placeholder.com/280x200/667eea/ffffff?text=MacBook+Pro',
        description: 'Powerful laptop with M2 Pro chip'
    },
    {
        id: 2,
        name: 'iPhone 14 Pro',
        brand: 'Apple',
        category: 'phones',
        price: 999,
        rating: 4.7,
        image: 'https://via.placeholder.com/280x200/764ba2/ffffff?text=iPhone+14+Pro',
        description: 'Latest iPhone with advanced camera system'
    },
    {
        id: 3,
        name: 'Samsung Galaxy S23',
        brand: 'Samsung',
        category: 'phones',
        price: 899,
        rating: 4.5,
        image: 'https://via.placeholder.com/280x200/3498db/ffffff?text=Galaxy+S23',
        description: 'Flagship Android smartphone'
    },
    {
        id: 4,
        name: 'iPad Air',
        brand: 'Apple',
        category: 'tablets',
        price: 599,
        rating: 4.6,
        image: 'https://via.placeholder.com/280x200/9b59b6/ffffff?text=iPad+Air',
        description: 'Versatile tablet for work and play'
    },
    {
        id: 5,
        name: 'Dell XPS 13',
        brand: 'Dell',
        category: 'laptops',
        price: 1299,
        rating: 4.4,
        image: 'https://via.placeholder.com/280x200/e74c3c/ffffff?text=Dell+XPS+13',
        description: 'Ultrabook with premium build'
    },
    {
        id: 6,
        name: 'Samsung Galaxy Tab S9',
        brand: 'Samsung',
        category: 'tablets',
        price: 799,
        rating: 4.3,
        image: 'https://via.placeholder.com/280x200/f39c12/ffffff?text=Galaxy+Tab+S9',
        description: 'High-performance Android tablet'
    },
    {
        id: 7,
        name: 'HP Spectre x360',
        brand: 'HP',
        category: 'laptops',
        price: 1499,
        rating: 4.5,
        image: 'https://via.placeholder.com/280x200/1abc9c/ffffff?text=HP+Spectre',
        description: '2-in-1 convertible laptop'
    },
    {
        id: 8,
        name: 'Lenovo ThinkPad X1',
        brand: 'Lenovo',
        category: 'laptops',
        price: 1599,
        rating: 4.6,
        image: 'https://via.placeholder.com/280x200/34495e/ffffff?text=ThinkPad+X1',
        description: 'Business laptop with exceptional keyboard'
    },
    {
        id: 9,
        name: 'AirPods Pro',
        brand: 'Apple',
        category: 'accessories',
        price: 249,
        rating: 4.7,
        image: 'https://via.placeholder.com/280x200/16a085/ffffff?text=AirPods+Pro',
        description: 'Premium wireless earbuds'
    },
    {
        id: 10,
        name: 'Samsung Galaxy Watch 6',
        brand: 'Samsung',
        category: 'accessories',
        price: 399,
        rating: 4.4,
        image: 'https://via.placeholder.com/280x200/d35400/ffffff?text=Galaxy+Watch+6',
        description: 'Smartwatch with health tracking'
    },
    {
        id: 11,
        name: 'Magic Keyboard',
        brand: 'Apple',
        category: 'accessories',
        price: 149,
        rating: 4.5,
        image: 'https://via.placeholder.com/280x200/8e44ad/ffffff?text=Magic+Keyboard',
        description: 'Wireless keyboard for Apple devices'
    },
    {
        id: 12,
        name: 'Dell UltraSharp Monitor',
        brand: 'Dell',
        category: 'accessories',
        price: 599,
        rating: 4.6,
        image: 'https://via.placeholder.com/280x200/c0392b/ffffff?text=UltraSharp+Monitor',
        description: '27-inch 4K professional monitor'
    }
];

// Global state
let filteredProducts = [...products];
let cartCount = 0;

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const searchInput = document.getElementById('searchInput');
const priceRange = document.getElementById('priceRange');
const maxPriceDisplay = document.getElementById('maxPrice');
const sortSelect = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFilters');
const noResults = document.getElementById('noResults');
const cartCountElement = document.getElementById('cartCount');

// Initialize the app
function init() {
    renderProducts(filteredProducts);
    setupEventListeners();
}

// Render products
function renderProducts(productsToRender) {
    if (productsToRender.length === 0) {
        productsGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    productsGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-brand">${product.brand}</p>
                <span class="product-category">${product.category}</span>
                <div class="product-rating">
                    <div class="stars">${getStars(product.rating)}</div>
                    <span class="rating-value">${product.rating} (${Math.floor(Math.random() * 100) + 50} reviews)</span>
                </div>
                <div class="product-price">$${product.price}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-wishlist" onclick="toggleWishlist(${product.id})">
                        <i class="far fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Generate star rating HTML
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// Filter products
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const maxPrice = parseInt(priceRange.value);
    const selectedCategories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(cb => cb.value);
    const selectedBrands = Array.from(document.querySelectorAll('.brand-filter:checked'))
        .map(cb => cb.value);
    const selectedRating = document.querySelector('.rating-radio:checked').value;
    
    filteredProducts = products.filter(product => {
        // Search filter
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
                            product.brand.toLowerCase().includes(searchTerm) ||
                            product.description.toLowerCase().includes(searchTerm);
        
        // Price filter
        const matchesPrice = product.price <= maxPrice;
        
        // Category filter
        const matchesCategory = selectedCategories.length === 0 || 
                               selectedCategories.includes(product.category);
        
        // Brand filter
        const matchesBrand = selectedBrands.length === 0 || 
                            selectedBrands.includes(product.brand);
        
        // Rating filter
        let matchesRating = true;
        if (selectedRating !== 'all') {
            matchesRating = product.rating >= parseInt(selectedRating);
        }
        
        return matchesSearch && matchesPrice && matchesCategory && matchesBrand && matchesRating;
    });
    
    sortProducts();
}

// Sort products
function sortProducts() {
    const sortValue = sortSelect.value;
    
    switch(sortValue) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default:
            // Keep original order (featured)
            break;
    }
    
    renderProducts(filteredProducts);
}

// Add to cart
function addToCart(productId) {
    cartCount++;
    cartCountElement.textContent = cartCount;
    
    // Show success message
    const product = products.find(p => p.id === productId);
    showNotification(`${product.name} added to cart!`);
}

// Toggle wishlist
function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    const button = document.querySelector(`.product-card[data-id="${productId}"] .btn-wishlist i`);
    
    if (button.classList.contains('far')) {
        button.classList.remove('far');
        button.classList.add('fas');
        showNotification(`${product.name} added to wishlist!`);
    } else {
        button.classList.remove('fas');
        button.classList.add('far');
        showNotification(`${product.name} removed from wishlist!`);
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    if (!document.querySelector('#notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Clear all filters
function clearFilters() {
    searchInput.value = '';
    priceRange.value = 2000;
    maxPriceDisplay.textContent = '$2000';
    sortSelect.value = 'default';
    
    document.querySelectorAll('.category-filter, .brand-filter').forEach(cb => {
        cb.checked = false;
    });
    
    document.querySelector('.rating-radio[value="all"]').checked = true;
    
    filteredProducts = [...products];
    renderProducts(filteredProducts);
}

// Setup event listeners
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', filterProducts);
    
    // Price range
    priceRange.addEventListener('input', (e) => {
        maxPriceDisplay.textContent = `$${e.target.value}`;
        filterProducts();
    });
    
    // Category filters
    document.querySelectorAll('.category-filter').forEach(cb => {
        cb.addEventListener('change', filterProducts);
    });
    
    // Brand filters
    document.querySelectorAll('.brand-filter').forEach(cb => {
        cb.addEventListener('change', filterProducts);
    });
    
    // Rating filters
    document.querySelectorAll('.rating-radio').forEach(radio => {
        radio.addEventListener('change', filterProducts);
    });
    
    // Sort
    sortSelect.addEventListener('change', sortProducts);
    
    // Clear filters
    clearFiltersBtn.addEventListener('click', clearFilters);
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
