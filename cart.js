let cart = JSON.parse(localStorage.getItem('cart')) || {};

// Helper function to save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Get cart items as array (for use in offer.html or elsewhere)
function getCart() {
    return Object.values(cart);
}

// Add product to cart (global function for use in product cards)
function addToCart(productId, quantity = 1) {
    // Get product details from global 'products' (from product.js)
    let product = null;
    for (let category in products) {
        product = products[category].find(p => p.id === productId);
        if (product) break;
    }
    
    if (!product) {
        alert('Product not found!');
        return;
    }

    // Add or update in cart (include category for discounts)
    if (cart[productId]) {
        cart[productId].quantity += quantity;
    } else {
        cart[productId] = {
            ...product,
            quantity: quantity
        };
    }

    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart! Offers will be applied at checkout.`);
}

// Remove product from cart
function removeFromCart(productId) {
    delete cart[productId];
    saveCart();
    updateCartCount();
    renderCart(); // Re-render if on cart page
}

// Update quantity for a product in cart
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    if (cart[productId]) {
        cart[productId].quantity = parseInt(newQuantity);
        saveCart();
        updateCartCount();
        renderCart(); // Re-render if on cart page
    }
}

// Calculate subtotal (before discounts)
function getSubtotal() {
    let subtotal = 0;
    for (let id in cart) {
        const item = cart[id];
        subtotal += item.price * item.quantity;
    }
    return subtotal;
}

// Calculate discounts based on offers (now returns breakdown for all categories)
function getDiscountTotal() {
    let totalDiscount = 0;
    let details = []; // Array for breakdown: [{itemName, offerType, savings}]

    for (let id in cart) {
        const item = cart[id];
        let itemDiscount = 0;
        let offerType = '';

        if (item.category === 'vegetables') {
            // 20% off
            itemDiscount = (item.price * item.quantity) * 0.20;
            offerType = '20% OFF';
        } else if (item.category === 'sweets') {
            // B1G1: Pay for half if quantity >=2
            if (item.quantity >= 2) {
                itemDiscount = (item.price * Math.floor(item.quantity / 2));
                offerType = 'B1G1';
            }
        } else if (item.category === 'drinks') {
            // 15% off on packs (category-wide)
            itemDiscount = (item.price * item.quantity) * 0.15;
            offerType = '15% OFF';
        } else if (item.category === 'bakery') {
            // Flat 25% off
            itemDiscount = (item.price * item.quantity) * 0.25;
            offerType = '25% OFF';
        } else if (item.category === 'sauces') {
            // Combo Deals: 20% off (category-wide)
            itemDiscount = (item.price * item.quantity) * 0.20;
            offerType = '20% OFF';
        }

        if (itemDiscount > 0) {
            totalDiscount += itemDiscount;
            details.push({
                itemName: item.name,
                offerType: offerType,
                savings: itemDiscount.toFixed(2)
            });
        }
    }

    // Group by offer type for summary (e.g., total for all vegetables)
    let groupedDetails = {};
    details.forEach(detail => {
        const key = detail.offerType;
        if (!groupedDetails[key]) {
            groupedDetails[key] = { totalSavings: 0, items: [] };
        }
        groupedDetails[key].totalSavings += parseFloat(detail.savings);
        groupedDetails[key].items.push(detail.itemName);
    });

    return {
        total: totalDiscount,
        details: details, // Per-item for cart list
        grouped: groupedDetails // Grouped for summary
    };
}

// Calculate final total (subtotal - discount)
function getCartTotal() {
    const discountInfo = getDiscountTotal();
    return Math.max(0, getSubtotal() - discountInfo.total);
}

// Update cart count in header nav (works on all pages)
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// Render cart items on cart.html
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const appliedOffersElement = document.getElementById('applied-offers');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const cartDiscountElement = document.getElementById('cart-discount');
    const cartTotalElement = document.getElementById('cart-total');
    
    if (!cartItemsContainer) return; // Only render if on cart page

    if (Object.keys(cart).length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty. <a href="shop.html">Continue Shopping</a></p>';
        if (appliedOffersElement) appliedOffersElement.innerHTML = '';
        if (cartSubtotalElement) cartSubtotalElement.innerHTML = '';
        if (cartDiscountElement) cartDiscountElement.innerHTML = '';
        if (cartTotalElement) cartTotalElement.innerHTML = '';
        return;
    }

    const discountInfo = getDiscountTotal();
    let html = '';
    for (let id in cart) {
        const item = cart[id];
        let offerNote = '';
        let itemDiscount = 0;
        let offerType = '';
        let itemSubtotal = item.price * item.quantity;
        let discountedPrice = itemSubtotal;

        if (item.category === 'vegetables') {
            itemDiscount = itemSubtotal * 0.20;
            offerType = '20% OFF';
            discountedPrice -= itemDiscount;
            offerNote = `<span class="offer-badge">${offerType}</span> (Saved: ₹${itemDiscount.toFixed(2)})`;
        } else if (item.category === 'sweets' && item.quantity >= 2) {
            itemDiscount = item.price * Math.floor(item.quantity / 2);
            offerType = 'B1G1';
            discountedPrice -= itemDiscount;
            offerNote = `<span class="offer-badge">${offerType}</span> (Saved: ₹${itemDiscount.toFixed(2)})`;
        } else if (item.category === 'drinks') {
            itemDiscount = itemSubtotal * 0.15;
            offerType = '15% OFF';
            discountedPrice -= itemDiscount;
            offerNote = `<span class="offer-badge">${offerType}</span> (Saved: ₹${itemDiscount.toFixed(2)})`;
        } else if (item.category === 'bakery') {
            itemDiscount = itemSubtotal * 0.25;
            offerType = '25% OFF';
            discountedPrice -= itemDiscount;
            offerNote = `<span class="offer-badge">${offerType}</span> (Saved: ₹${itemDiscount.toFixed(2)})`;
        } else if (item.category === 'sauces') {
            itemDiscount = itemSubtotal * 0.20;
            offerType = '20% OFF';
            discountedPrice -= itemDiscount;
            offerNote = `<span class="offer-badge">${offerType}</span> (Saved: ₹${itemDiscount.toFixed(2)})`;
        }

        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" />
                <div style="flex: 1; margin-left: 1rem;">
                    <h3>${item.name} ${offerNote ? offerNote : ''}</h3>
                    <p>${item.price} ${item.unit} x ${item.quantity}</p>
                    <p style="color: #666; font-size: 0.9rem;">Subtotal: ₹${itemSubtotal.toFixed(2)} ${itemDiscount > 0 ? `<span class="item-discount">→ Discounted: ₹${discountedPrice.toFixed(2)}</span>` : ''}</p>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${id}, this.value)" style="width: 60px; padding: 0.25rem;" />
                </div>
                <div style="text-align: right;">
                    <p><strong>${itemDiscount > 0 ? `₹${discountedPrice.toFixed(2)}` : `₹${itemSubtotal.toFixed(2)}`} ${item.unit.replace('/kg', '').replace('/piece', '').replace('/pack', '').replace('/loaf', '')}</strong></p>
                    <button onclick="removeFromCart(${id})">Remove</button>
                </div>
            </div>
        `;
    }

    cartItemsContainer.innerHTML = html;

    // Render Applied Offers Summary
    if (appliedOffersElement) {
        if (discountInfo.grouped && Object.keys(discountInfo.grouped).length > 0) {
            let offersHtml = '<h3>Applied Offers</h3><ul>';
            let totalSavings = 0;
            for (let offerType in discountInfo.grouped) {
                const group = discountInfo.grouped[offerType];
                totalSavings += group.totalSavings;
                offersHtml += `<li><span>${offerType} on ${group.items.join(', ')}</span><span class="savings">-₹${group.totalSavings.toFixed(2)}</span></li>`;
            }
            offersHtml += `<li style="font-weight: bold; border-top: 2px solid #00b14f; padding-top: 0.5rem;"><span>Total Savings</span><span class="savings">-₹${totalSavings.toFixed(2)}</span></li></ul>`;
            appliedOffersElement.innerHTML = offersHtml;
        } else {
            appliedOffersElement.innerHTML = '<p class="no-offers">No offers applied to your cart.</p>';
        }
    }

    // Render totals
    const subtotal = getSubtotal();
    const total = getCartTotal();

    if (cartSubtotalElement) cartSubtotalElement.innerHTML = `<strong>Subtotal: ${subtotal.toFixed(2)} ₹</strong>`;
    if (cartDiscountElement) cartDiscountElement.innerHTML = `<strong>Total Discount (Offers): -${discountInfo.total.toFixed(2)} ₹</strong>`;
    if (cartTotalElement) cartTotalElement.innerHTML = `<strong>Final Total: ${total.toFixed(2)} ₹</strong>`;
}

// Validate and save delivery address
function validateAndSaveAddress() {
    const fullName = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const state = document.getElementById('state').value.trim();
    const pincode = document.getElementById('pincode').value.trim();

    const errorEl = document.getElementById('address-error');
    if (!fullName || !phone || !address || !city || !state || !pincode) {
        if (errorEl) {
            errorEl.textContent = 'All address fields are required.';
            errorEl.style.display = 'block';
        } else {
            alert('All address fields are required.');
        }
        return null;
    }
    if (phone.length < 10 || isNaN(phone)) {
        if (errorEl) {
            errorEl.textContent = 'Invalid phone number (must be 10 digits).';
            errorEl.style.display = 'block';
        }
        return null;
    }
    if (pincode.length !== 6 || isNaN(pincode)) {
        if (errorEl) {
            errorEl.textContent = 'Invalid pincode (must be 6 digits).';
            errorEl.style.display = 'block';
        }
        return null;
    }

    // Save to localStorage (user-specific if logged in)
    const addressData = { fullName, phone, address, city, state, pincode };
    localStorage.setItem('userAddress', JSON.stringify(addressData));
    if (errorEl) errorEl.style.display = 'none';
    return addressData;
}

// Place order with address validation and expanded payment options
function placeOrder() {
    // Check if logged in
    if (typeof isLoggedIn === 'function' && !isLoggedIn()) {
        alert('Please login to place an order!');
        window.location.href = 'login.html';
        return;
    }

    if (Object.keys(cart).length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Validate and save address
    const address = validateAndSaveAddress();
    if (!address) return;

    // Get payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value;
    if (!paymentMethod) {
        const errorEl = document.getElementById('payment-error');
        if (errorEl) {
            errorEl.textContent = 'Please select a payment method.';
            errorEl.style.display = 'block';
        } else {
            alert('Please select a payment method!');
        }
        return;
    }

    const total = getCartTotal();
    const user = (typeof getCurrentUser  === 'function') ? getCurrentUser () : { username: 'Guest' };
    const fullAddress = `${address.fullName}, ${address.address}, ${address.city}, ${address.state} - ${address.pincode} (Ph: ${address.phone})`;

    if (paymentMethod === 'cod') {
        alert(`Order placed successfully via Cash on Delivery for ${user.username}!\nDelivering to: ${fullAddress}\nTotal: ${total.toFixed(2)} ₹ (Offers applied)\nThank you for shopping with Blinkit! (ETA: 10-30 min)`);
    } else if (paymentMethod === 'online') {
        const onlineMethod = document.querySelector('input[name="online-method"]:checked')?.value;
        if (!onlineMethod) {
            const errorEl = document.getElementById('payment-error');
            if (errorEl) {
                errorEl.textContent = 'Please select an online payment method.';
                errorEl.style.display = 'block';
            } else {
                alert('Please select an online payment method!');
            }
            return;
        }

        let simulationMsg = '';
        let redirectUrl = '#'; // Mock URL for simulation

        switch (onlineMethod) {
            case 'gpay':
                simulationMsg = 'Opening GPay UPI Intent (App) or Redirecting to UPI Page (Web)...';
                redirectUrl = 'https://pay.google.com/gp/payments/i/0'; // Mock GPay web
                // App simulation: window.location.href = 'intent://pay?amount=' + total + '#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end';
                break;
            case 'paytm':
                simulationMsg = 'Opening Paytm UPI/Wallet (App) or Redirecting to Paytm Page (Web)...';
                redirectUrl = 'https://paytm.com/pay'; // Mock Paytm web
                // App: window.location.href = 'paytmmp://pay?amount=' + total;
                break;
            case 'credit':
                simulationMsg = 'Redirecting to secure Credit Card form (Stripe/Razorpay - Web/App)...';
                redirectUrl = 'https://checkout.stripe.com/pay'; // Mock Stripe
                // App: Integrate Stripe SDK
                break;
            case 'debit':
                simulationMsg = 'Redirecting to secure Debit Card form (Razorpay - Web/App)...';
                redirectUrl = 'https://razorpay.com/pay'; // Mock Razorpay
                // App: Similar to credit
                break;
            case 'netbanking':
                simulationMsg = 'Redirecting to Net Banking list (HDFC/ICICI/SBI etc. via Razorpay - Web/App)...';
                redirectUrl = 'https://razorpay.com/netbanking'; // Mock Razorpay net banking
                // App: Integrate Razorpay SDK with netbanking option
                break;
            default:
                alert('Unknown payment method selected.');
                return;
        }

        // Simulate payment process
        alert(`${simulationMsg}\nFor ${user.username} | Delivering to: ${fullAddress}\nTotal: ${total.toFixed(2)} ₹ (Offers applied)\n\nDemo: In real app/web, integrate SDK/API here. Payment success assumed.`);
        
        // Simulate redirect (opens new tab/window for demo; in real, use SDK modal or redirect)
        if (redirectUrl !== '#') {
            window.open(redirectUrl, '_blank'); // Mock redirect
        }
        
        // Assume success after simulation (in real, wait for callback/webhook)
        alert('Payment successful! Order confirmed.');
    }
    
    // Clear cart on success (all methods)
    cart = {};
    saveCart();
    updateCartCount();
    renderCart();
    
    // Redirect to home
    window.location.href = 'index.html';
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // If on cart page, render cart
    if (document.getElementById('cart-items')) {
        renderCart();
    }
});