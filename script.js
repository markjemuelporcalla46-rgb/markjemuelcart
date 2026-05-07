let products = [
    { id: 1, name: "Wireless Headphones", price: 1299, image: "🎧" },
    { id: 2, name: "Smart Watch", price: 2499, image: "⌚" },
    { id: 3, name: "Laptop Stand", price: 799, image: "💻" },
    { id: 4, name: "Mechanical Keyboard", price: 1899, image: "⌨️" },
    { id: 5, name: "RGB Mousepad", price: 599, image: "🖱️" }
];

let cart = [];

// Render Products
function renderProducts() {
    const container = document.getElementById('products-grid');
    container.innerHTML = '';

    products.forEach(product => {
        const isInCart = cart.some(item => item.id === product.id);
        
        const cardHTML = `
            <div class="product-card bg-white rounded-2xl overflow-hidden border border-zinc-200">
                <div class="h-52 bg-zinc-50 flex items-center justify-center text-7xl border-b">
                    ${product.image}
                </div>
                <div class="p-5">
                    <h4 class="font-semibold text-lg leading-tight">${product.name}</h4>
                    <p class="text-emerald-600 font-bold text-2xl mt-2">₱${product.price}</p>
                    
                    <button onclick="addToCart(${product.id})"
                            class="mt-4 w-full py-3.5 ${isInCart ? 'bg-zinc-300 text-zinc-500 cursor-default' : 'bg-black hover:bg-zinc-800'} text-white font-medium rounded-xl transition">
                        ${isInCart ? '✓ Added' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

// Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    renderProducts();
}

// Update Cart
function updateCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 text-center text-zinc-400">
                <div class="text-6xl mb-4">🛍️</div>
                <p class="font-medium">Your cart is empty</p>
            </div>
        `;
        updateSummary(0);
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        const itemHTML = `
            <div class="cart-item flex justify-between py-4 border-b last:border-none">
                <div>
                    <p class="font-medium">${item.name}</p>
                    <p class="text-sm text-zinc-500">₱${item.price} × ${item.quantity}</p>
                    <p class="font-semibold text-emerald-600">₱${subtotal}</p>
                </div>
                
                <div class="flex flex-col items-end">
                    <div class="flex items-center border border-zinc-300 rounded-xl">
                        <button onclick="changeQuantity(${index}, -1)" 
                                class="w-8 h-8 flex items-center justify-center text-lg font-medium hover:bg-zinc-100 rounded-l-xl">-</button>
                        <span class="px-3 font-medium">${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)" 
                                class="w-8 h-8 flex items-center justify-center text-lg font-medium hover:bg-zinc-100 rounded-r-xl">+</button>
                    </div>
                    <button onclick="removeFromCart(${index})" 
                            class="text-red-500 text-sm mt-3 hover:underline">Remove</button>
                </div>
            </div>
        `;
        container.innerHTML += itemHTML;
    });

    updateSummary(total);
}

function updateSummary(total) {
    document.getElementById('cart-items-count').textContent = cart.length;
    document.getElementById('cart-count').textContent = cart.length;
    document.getElementById('cart-total').textContent = `₱${total}`;
    document.getElementById('cart-total-header').textContent = `₱${total}`;
}

// Quantity Change
function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart.splice(index, 1);
    updateCart();
    renderProducts();
}

// Remove Item
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
    renderProducts();
}

// Clear Cart
function clearCart() {
    if (confirm("Clear the entire cart?")) {
        cart = [];
        updateCart();
        renderProducts();
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) return alert("Your cart is empty!");
    
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    alert(`✅ Purchase Successful!\n\nTotal: ₱${total}\n\nThank you for shopping at ShopHub!`);
    
    cart = [];
    updateCart();
    renderProducts();
}

// Initialize
window.onload = () => {
    renderProducts();
    updateCart();
};