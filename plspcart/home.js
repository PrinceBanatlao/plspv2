// home.js
const products = [
    { id: 1, name: 'Polo Shirt', price: 450, program: 'BSIT', size: 'Medium', type: 'Uniforms', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', description: 'Official university polo shirt made from premium cotton blend' },
    { id: 2, name: 'PE Uniform', price: 550, program: 'BSCS', size: 'Large', type: 'PE', image: 'https://images.unsplash.com/photo-1552674608-7e4eeaf3906a?w=400', description: 'Complete PE uniform set with breathable fabric' },
    { id: 3, name: 'Lab Coat', price: 850, program: 'BSECE', size: 'XL', type: 'Accessories', image: 'https://images.unsplash.com/photo-1581236009476-3d71dbcb5f3d?w=400', description: 'Professional lab coat with multiple pockets' },
    { id: 4, name: 'ID Lace', price: 50, program: 'BSIT', size: 'One Size', type: 'Accessories', image: 'https://images.unsplash.com/photo-1608043152266-6a3fd6a2bd45?w=400', description: 'Durable ID lace with university logo' },
];

let selectedCartItems = new Set();

function displayProducts(filteredProducts) {
    const container = document.getElementById('products-container');
    container.innerHTML = '';
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <div class="product-image" onclick="openProductModal(${product.id})" style="cursor: pointer;">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h3 onclick="openProductModal(${product.id})" style="cursor: pointer;">${product.name}</h3>
            <p>₱${product.price}</p>
            <p>Program: ${product.program}</p>
            <p>Size: ${product.size}</p>
            <div class="product-buttons">
                <button class="buy-now-btn" onclick="buyNow(${product.id})">Buy</button>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('product-details').innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-modal-img">
            <div class="product-modal-details">
                <h2>${product.name}</h2>
                <p><strong>Price:</strong> ₱${product.price}</p>
                <p><strong>Program:</strong> ${product.program}</p>
                <p><strong>Size:</strong> ${product.size}</p>
                <p><strong>Type:</strong> ${product.type}</p>
                <div class="product-modal-description">
                    <strong>Description:</strong><br>${product.description}
                </div>
                <div class="product-size-guide">
                    <h4>📏 Size Guide</h4>
                    <p><strong>Small:</strong> Chest 34-36", Waist 28-30"</p>
                    <p><strong>Medium:</strong> Chest 38-40", Waist 32-34"</p>
                    <p><strong>Large:</strong> Chest 42-44", Waist 36-38"</p>
                    <p><strong>XL:</strong> Chest 46-48", Waist 40-42"</p>
                </div>
            </div>
        `;
        document.getElementById('product-modal').classList.add('active');
    }
}

function closeProductModal() {
    document.getElementById('product-modal').classList.remove('active');
}

function filterProducts() {
    const search = document.getElementById('search-input').value.toLowerCase();
    const program = document.getElementById('program-filter').value;
    const size = document.getElementById('size-filter').value;
    const type = document.getElementById('type-filter').value;

    const filtered = products.filter(product => {
        return (
            product.name.toLowerCase().includes(search) &&
            (program === '' || product.program === program) &&
            (size === '' || product.size === size) &&
            (type === '' || product.type === type)
        );
    });
    displayProducts(filtered);
}

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === id);
    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
        alert('Added to cart!');
    }
}

function buyNow(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const product = products.find(p => p.id === id);
    if (product) {
        cart = [product]; // Replace cart with this item for immediate buy
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
        alert('Item added to cart for immediate purchase!');
    }
}

function displayCart() {
    const container = document.getElementById('cart-items');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #6c757d;">Your cart is empty</p>';
        document.getElementById('delete-selected').style.display = 'none';
        document.getElementById('buy-selected').style.display = 'none';
        return;
    }

    selectedCartItems.clear(); // Reset selection on refresh

    cart.forEach((item, index) => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <input type="checkbox" onchange="toggleCartItem(${index})">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <p><strong>${item.name}</strong></p>
                <p>₱${item.price}</p>
                <p>${item.program} - ${item.size}</p>
            </div>
        `;
        container.appendChild(cartItem);
    });

    updateCartButtons();
}

function toggleCartItem(index) {
    const checkbox = event.target;
    if (checkbox.checked) {
        selectedCartItems.add(index);
    } else {
        selectedCartItems.delete(index);
    }
    updateCartButtons();
}

function updateCartButtons() {
    const hasSelection = selectedCartItems.size > 0;
    document.getElementById('delete-selected').style.display = hasSelection ? 'inline-block' : 'none';
    document.getElementById('buy-selected').style.display = hasSelection ? 'inline-block' : 'none';
}

function deleteSelected() {
    if (selectedCartItems.size === 0) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const selectedArray = Array.from(selectedCartItems).sort((a, b) => b - a);
    
    selectedArray.forEach(index => {
        cart.splice(index, 1);
    });
    
    selectedCartItems.clear();
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}

function buySelected() {
    if (selectedCartItems.size === 0) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const selectedArray = Array.from(selectedCartItems);
    const selectedItems = selectedArray.map(index => cart[index]).filter(item => item);
    
    // For buy, we can keep only selected in cart or process checkout
    localStorage.setItem('cart', JSON.stringify(selectedItems)); // Keep only selected for checkout
    alert('Proceeding to checkout with selected items...');
    
    selectedCartItems.clear();
    updateCartCount();
    displayCart();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    sidebar.classList.toggle('active');
    displayCart(); // Refresh cart when opening
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    document.getElementById('cart-count').textContent = cart.length;
}

window.onload = () => {
    displayProducts(products);
    displayCart();
    updateCartCount();
    
    // Close modals when clicking outside
    window.onclick = function(event) {
        const productModal = document.getElementById('product-modal');
        const cartSidebar = document.getElementById('cart-sidebar');
        
        if (event.target === productModal) {
            closeProductModal();
        }
        if (event.target === cartSidebar && !event.target.closest('.cart-content')) {
            toggleCart();
        }
    }
};