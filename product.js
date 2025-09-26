
// product.js

const products = {
  vegetables: [
    { id: 1, name: "Tomato", price: 60, unit: "₹/kg", image: "images/vegetables-tomato.jpg", category: "vegetables" },
    { id: 2, name: "Potato", price: 40, unit: "₹/kg", image: "images/vegetables-potato.jpg", category: "vegetables" },
    { id: 3, name: "Onion", price: 28, unit: "₹/kg", image: "images/vegetables-onion.jpg", category: "vegetables" },
    { id: 4, name: "Carrot", price: 40, unit: "₹/kg", image: "images/vegetables-carrot.jpg", category: "vegetables" },
    { id: 5, name: "Cabbage", price: 35, unit: "₹/kg", image: "images/vegetables-cabbage.jpg", category: "vegetables" },
    { id: 6, name: "Cauliflower", price: 45, unit: "₹/kg", image: "images/vegetables-cauliflower.jpg", category: "vegetables" },
    { id: 7, name: "Spinach", price: 20, unit: "₹/bunch", image: "images/vegetables-spinach.jpg", category: "vegetables" },
    { id: 8, name: "Brinjal", price: 32, unit: "₹/kg", image: "images/vegetables-brinjal.jpg", category: "vegetables" },
    { id: 9, name: "Lady Finger", price: 38, unit: "₹/kg", image: "images/vegetables-ladyfinger.jpg", category: "vegetables" },
    { id: 10, name: "Capsicum", price: 50, unit: "₹/kg", image: "images/vegetables-capsicum.jpg", category: "vegetables" },
    { id: 11, name: "Green Peas", price: 70, unit: "₹/kg", image: "images/vegetables-peas.jpg", category: "vegetables" },
    { id: 12, name: "Drumstick", price: 55, unit: "₹/kg", image: "images/vegetables-drumstick.jpg", category: "vegetables" },
    { id: 13, name: "Bottle Gourd", price: 28, unit: "₹/kg", image: "images/vegetables-bottlegourd.jpg", category: "vegetables" },
    { id: 14, name: "Bitter Gourd", price: 45, unit: "₹/kg", image: "images/vegetables-bittergourd.jpg", category: "vegetables" },
    { id: 15, name: "Pumpkin", price: 35, unit: "₹/kg", image: "images/vegetables-pumpkin.jpg", category: "vegetables" },
    { id: 16, name: "Radish", price: 30, unit: "₹/kg", image: "images/vegetables-radish.jpg", category: "vegetables" },
    { id: 17, name: "Beetroot", price: 35, unit: "₹/kg", image: "images/vegetables-beetroot.jpg", category: "vegetables" },
    { id: 18, name: "French Beans", price: 60, unit: "₹/kg", image: "images/vegetables-beans.jpg", category: "vegetables" },
    { id: 19, name: "Coriander", price: 15, unit: "₹/bunch", image: "images/vegetables-coriander.jpg", category: "vegetables" },
    { id: 20, name: "Mint Leaves", price: 10, unit: "₹/bunch", image: "images/vegetables-mint.jpg", category: "vegetables" },
    { id: 21, name: "Green Chilli", price: 40, unit: "₹/kg", image: "images/vegetables-chilli.jpg", category: "vegetables" },
    { id: 22, name: "Garlic", price: 90, unit: "₹/kg", image: "images/vegetables-garlic.jpg", category: "vegetables" },
    { id: 23, name: "Ginger", price: 100, unit: "₹/kg", image: "images/vegetables-ginger.jpg", category: "vegetables" },
    { id: 24, name: "Mushroom", price: 150, unit: "₹/pack", image: "images/vegetables-mushroom.jpg", category: "vegetables" },
    { id: 25, name: "Sweet Corn", price: 55, unit: "₹/pack", image: "images/vegetables-corn.jpg", category: "vegetables" }
  ],

  sweets: [
    { id: 51, name: "Gulab Jamun", price: 120, unit: "₹/box", image: "images/sweets-gulabjamun.jpg", category: "sweets" },
    { id: 52, name: "Rasgulla", price: 150, unit: "₹/box", image: "images/sweets-rasgulla.jpg", category: "sweets" },
    { id: 53, name: "Ladoo", price: 100, unit: "₹/box", image: "images/sweets-ladoo.jpg", category: "sweets" },
    { id: 54, name: "Barfi", price: 130, unit: "₹/box", image: "images/sweets-barfi.jpg", category: "sweets" },
    { id: 55, name: "Kaju Katli", price: 300, unit: "₹/box", image: "images/sweets-kajukatli.jpg", category: "sweets" },
    { id: 56, name: "Jalebi", price: 80, unit: "₹/box", image: "images/sweets-jalebi.jpg", category: "sweets" },
    { id: 57, name: "Peda", price: 200, unit: "₹/box", image: "images/sweets-peda.jpg", category: "sweets" },
    { id: 58, name: "Halwa", price: 90, unit: "₹/box", image: "images/sweets-halwa.jpg", category: "sweets" },
    { id: 59, name: "Cham Cham", price: 140, unit: "₹/box", image: "images/sweets-chamcham.jpg", category: "sweets" },
    { id: 60, name: "Sandesh", price: 150, unit: "₹/box", image: "images/sweets-sandesh.jpg", category: "sweets" },
    { id: 61, name: "Malpua", price: 120, unit: "₹/box", image: "images/sweets-malpua.jpg", category: "sweets" },
    { id: 62, name: "Balushahi", price: 100, unit: "₹/box", image: "images/sweets-balushahi.jpg", category: "sweets" },
    { id: 63, name: "Soan Papdi", price: 90, unit: "₹/box", image: "images/sweets-soanpapdi.jpg", category: "sweets" },
    { id: 64, name: "Patisa", price: 95, unit: "₹/box", image: "images/sweets-patisa.jpg", category: "sweets" },
    { id: 65, name: "Kesari", price: 130, unit: "₹/box", image: "images/sweets-kesari.jpg", category: "sweets" },
    { id: 66, name: "Modak", price: 160, unit: "₹/box", image: "images/sweets-modak.jpg", category: "sweets" },
    { id: 67, name: "Chikki", price: 85, unit: "₹/pack", image: "images/sweets-chikki.jpg", category: "sweets" },
    { id: 68, name: "Kalakand", price: 140, unit: "₹/box", image: "images/sweets-kalakand.jpg", category: "sweets" },
    { id: 69, name: "Shrikhand", price: 220, unit: "₹/pack", image: "images/sweets-shrikhand.jpg", category: "sweets" },
    { id: 70, name: "Rabri", price: 150, unit: "₹/pack", image: "images/sweets-rabri.jpg", category: "sweets" },
    { id: 71, name: "Basundi", price: 160, unit: "₹/pack", image: "images/sweets-basundi.jpg", category: "sweets" },
    { id: 72, name: "Milk Cake", price: 180, unit: "₹/box", image: "images/sweets-milkcake.jpg", category: "sweets" },
    { id: 73, name: "Gajar Halwa", price: 200, unit: "₹/kg", image: "images/sweets-gajarhalwa.jpg", category: "sweets" },
    { id: 74, name: "Besan Ladoo", price: 110, unit: "₹/box", image: "images/sweets-besanladoo.jpg", category: "sweets" },
    { id: 75, name: "Mysore Pak", price: 140, unit: "₹/box", image: "images/sweets-mysorepak.jpg", category: "sweets" }
  ],

  bakery: [
    { id: 101, name: "Chocolate Biscuit", price: 40, unit: "₹/pack", image: "images/bakery-biscuit.jpg", category: "bakery" },
    { id: 102, name: "Bread", price: 35, unit: "₹/loaf", image: "images/bakery-bread.jpg", category: "bakery" },
    { id: 103, name: "Cake", price: 250, unit: "₹/kg", image: "images/bakery-cake.jpg", category: "bakery" },
    { id: 104, name: "Pastry", price: 60, unit: "₹/piece", image: "images/bakery-pastry.jpg", category: "bakery" },
    { id: 105, name: "Cookies", price: 80, unit: "₹/pack", image: "images/bakery-cookies.jpg", category: "bakery" },
    { id: 106, name: "Donut", price: 160, unit: "₹/piece", image: "images/bakery-donut.jpg", category: "bakery" },
    { id: 107, name: "Croissant", price: 90, unit: "₹/piece", image: "images/bakery-croissant.jpg", category: "bakery" },
    { id: 108, name: "Muffin", price: 75, unit: "₹/piece", image: "images/bakery-muffin.jpg", category: "bakery" },
    { id: 109, name: "Brownie", price: 100, unit: "₹/piece", image: "images/bakery-brownie.jpg", category: "bakery" },
    { id: 110, name: "Toast", price: 45, unit: "₹/pack", image: "images/bakery-toast.jpg", category: "bakery" },
    { id: 111, name: "Khari Biscuit", price: 55, unit: "₹/pack", image: "images/bakery-khari.jpg", category: "bakery" },
    { id: 112, name: "Pav", price: 30, unit: "₹/pack", image: "images/bakery-pav.jpg", category: "bakery" },
    { id: 113, name: "Pizza Base", price: 40, unit: "₹/pack", image: "images/bakery-pizzabase.jpg", category: "bakery" },
    { id: 114, name: "Bun", price: 35, unit: "₹/pack", image: "images/bakery-bun.jpg", category: "bakery" },
    { id: 115, name: "Garlic Bread", price: 120, unit: "₹/pack", image: "images/bakery-garlicbread.jpg", category: "bakery" },
    { id: 116, name: "Swiss Roll", price: 150, unit: "₹/piece", image: "images/bakery-swissroll.jpg", category: "bakery" },
    { id: 117, name: "Fruit Cake", price: 250, unit: "₹/kg", image: "images/bakery-fruitcake.jpg", category: "bakery" },
    { id: 118, name: "Plum Cake", price: 250, unit: "₹/kg", image: "images/bakery-plumcake.jpg", category: "bakery" },
    { id: 119, name: "Cupcake", price: 60, unit: "₹/piece", image: "images/bakery-cupcake.jpg", category: "bakery" },
    { id: 120, name: "Rusk", price: 50, unit: "₹/pack", image: "images/bakery-rusk.jpg", category: "bakery" },
    { id: 121, name: "Banana Bread", price: 200, unit: "₹/loaf", image: "images/bakery-bananabread.jpg", category: "bakery" },
    { id: 122, name: "Cheese Roll", price: 80, unit: "₹/piece", image: "images/bakery-cheeseroll.jpg", category: "bakery" },
    { id: 123, name: "Samosa Puff", price: 40, unit: "₹/piece", image: "images/bakery-samosapuff.jpg", category: "bakery" },
    { id: 124, name: "Kharis", price: 60, unit: "₹/pack", image: "images/bakery-kharis.jpg", category: "bakery" },
    { id: 125, name: "Pineapple Pastry", price: 70, unit: "₹/piece", image: "images/bakery-pineapplepastry.jpg", category: "bakery" }
  ],

   sauces: [
    { id: 151, name: "Tomato Ketchup", price: 130, unit: "₹/bottle", image: "images/sauces-tomato-ketchup.jpg", category: "sauces" },
    { id: 152, name: "Chili Sauce", price: 90, unit: "₹/bottle", image: "images/sauces-chili-sauce.jpg", category: "sauces" },
    { id: 153, name: "Soy Sauce", price: 110, unit: "₹/bottle", image: "images/sauces-soy-sauce.jpg", category: "sauces" },
    { id: 154, name: "Mayonnaise", price: 120, unit: "₹/jar", image: "images/sauces-mayonnaise.jpg", category: "sauces" },
    { id: 155, name: "Mustard Sauce", price: 110, unit: "₹/bottle", image: "images/sauces-mustard-sauce.jpg", category: "sauces" },
    { id: 156, name: "Pizza Sauce", price: 95, unit: "₹/bottle", image: "images/sauces-pizza-sauce.jpg", category: "sauces" },
    { id: 157, name: "Pasta Sauce", price: 100, unit: "₹/bottle", image: "images/sauces-pasta-sauce.jpg", category: "sauces" },
    { id: 158, name: "Green Chilli Sauce", price: 90, unit: "₹/bottle", image: "images/sauces-green-chilli-sauce.jpg", category: "sauces" },
    { id: 159, name: "Schezuan Sauce", price: 120, unit: "₹/bottle", image: "images/sauces-schezuan-sauce.jpg", category: "sauces" },
    { id: 160, name: "Tamarind Sauce", price: 75, unit: "₹/bottle", image: "images/sauces-tamarind-sauce.jpg", category: "sauces" },
    { id: 161, name: "Mint Chutney", price: 60, unit: "₹/bottle", image: "images/sauces-mint-chutney.jpg", category: "sauces" },
    { id: 162, name: "Coconut Chutney", price: 70, unit: "₹/bottle", image: "images/sauces-coconut-chutney.jpg", category: "sauces" },
    { id: 163, name: "Hummus", price: 140, unit: "₹/jar", image: "images/sauces-hummus.jpg", category: "sauces" },
    { id: 164, name: "Ranch Dip", price: 180, unit: "₹/bottle", image: "images/sauces-ranch-dip.jpg", category: "sauces" },
    { id: 165, name: "BBQ Sauce", price: 140, unit: "₹/bottle", image: "images/sauces-bbq-sauce.jpg", category: "sauces" },
    { id: 166, name: "Honey Mustard", price: 160, unit: "₹/bottle", image: "images/sauces-honey-mustard.jpg", category: "sauces" },
    { id: 167, name: "Thousand Island", price: 170, unit: "₹/bottle", image: "images/sauces-thousand-island.jpg", category: "sauces" },
    { id: 168, name: "Hot Sauce", price: 100, unit: "₹/bottle", image: "images/sauces-hot-sauce.jpg", category: "sauces" },
    { id: 169, name: "Sweet Chilli Sauce", price: 95, unit: "₹/bottle", image: "images/sauces-sweet-chilli-sauce.jpg", category: "sauces" },
    { id: 170, name: "Peanut Butter", price: 200, unit: "₹/jar", image: "images/sauces-peanut-butter.jpg", category: "sauces" },
    { id: 171, name: "Chocolate Syrup", price: 180, unit: "₹/bottle", image: "images/sauces-chocolate-syrup.jpg", category: "sauces" },
    { id: 172, name: "Caramel Syrup", price: 190, unit: "₹/bottle", image: "images/sauces-caramel-syrup.jpg", category: "sauces" },
    { id: 173, name: "Cheese Spread", price: 150, unit: "₹/jar", image: "images/sauces-cheese-spread.jpg", category: "sauces" },
    { id: 174, name: "Garlic Dip", price: 120, unit: "₹/bottle", image: "images/sauces-garlic-dip.jpg", category: "sauces" },
    { id: 175, name: "Chipotle Sauce", price: 160, unit: "₹/bottle", image: "images/sauces-chipotle-sauce.jpg", category: "sauces" }
    ],
    
    drinks: [
    { id: 201, name: "Mango Juice", price: 30, unit: "₹/bottle", image: "images/drinks-mango-juice.jpg", category: "drinks" },
    { id: 202, name: "Orange Juice", price: 75, unit: "₹/bottle", image: "images/drinks-orange-juice.jpg", category: "drinks" },
    { id: 203, name: "Apple Juice", price: 40, unit: "₹/bottle", image: "images/drinks-apple-juice.jpg", category: "drinks" },
    { id: 204, name: " 7 up", price: 45, unit: "₹/bottle", image: "images/drinks-7-up.jpg", category: "drinks" },
    { id: 205, name: "Mineral Water", price: 20, unit: "₹/bottle", image: "images/drinks-mineral-water.jpg", category: "drinks" },
    { id: 206, name: "Mountain Dew", price: 45, unit: "₹/bottle", image: "images/drinks-mountain-dew.jpg", category: "drinks" },
    { id: 207, name: "Limca Lemon", price: 30, unit: "₹/bottle", image: "images/drinks-limca-lemon.jpg", category: "drinks" },
    { id: 208, name: "Energy Drink", price: 95, unit: "₹/can", image: "images/drinks-energy-drink.jpg", category: "drinks" },
    { id: 209, name: "Green Tea", price: 120, unit: "₹/pack", image: "images/drinks-green-tea.jpg", category: "drinks" },
    { id: 210, name: "Black Coffee", price: 150, unit: "₹/pack", image: "images/drinks-black-coffee.jpg", category: "drinks" },
    { id: 211, name: "Coconut Water", price: 40, unit: "₹/bottle", image: "images/drinks-coconut-water.jpg", category: "drinks" },
    { id: 212, name: "Buttermilk", price: 25, unit: "₹/pack", image: "images/drinks-buttermilk.jpg", category: "drinks" },
    { id: 213, name: "Milkshake", price: 60, unit: "₹/bottle", image: "images/drinks-milkshake.jpg", category: "drinks" },
    { id: 214, name: "Iced Tea", price: 70, unit: "₹/bottle", image: "images/drinks-iced-tea.jpg", category: "drinks" },
    { id: 215, name: "Protein Shake", price: 200, unit: "₹/bottle", image: "images/drinks-protein-shake.jpg", category: "drinks" },
    { id: 216, name: "Hot Chocolate", price: 180, unit: "₹/pack", image: "images/drinks-hot-chocolate.jpg", category: "drinks" },
    { id: 217, name: "Strawberry Juice", price: 50, unit: "₹/bottle", image: "images/drinks-strawberry-juice.jpg", category: "drinks" },
    { id: 218, name: "Pineapple Juice", price: 45, unit: "₹/bottle", image: "images/drinks-pineapple-juice.jpg", category: "drinks" },
    { id: 219, name: "Grape Juice", price: 55, unit: "₹/bottle", image: "images/drinks-grape-juice.jpg", category: "drinks" },
    { id: 220, name: "Aloe Vera Drink", price: 70, unit: "₹/bottle", image: "images/drinks-aloe-vera-drink.jpg", category: "drinks" },
    { id: 221, name: "Cold Coffee", price: 90, unit: "₹/bottle", image: "images/drinks-cold-coffee.jpg", category: "drinks" },
    { id: 222, name: "Mocktail", price: 120, unit: "₹/bottle", image: "images/drinks-mocktail.jpg", category: "drinks" },
    { id: 223, name: "Herbal Tea", price: 150, unit: "₹/pack", image: "images/drinks-herbal-tea.jpg", category: "drinks" },
    { id: 224, name: "Sparkling Water", price: 60, unit: "₹/bottle", image: "images/drinks-sparkling-water.jpg", category: "drinks" },
    { id: 225, name: "Lassi", price: 45, unit: "₹/pack", image: "images/drinks-lassi.jpg", category: "drinks" },
    { id: 226, name: "Sprite", price: 45, unit: "₹/bottle", image: "images/drinks-sprite.jpg", category: "drinks" },
    { id: 227, name: "Frooti", price: 40, unit: "₹/bottle", image: "images/drinks-frooti.jpg", category: "drinks" },
    { id: 228, name: "Fanta", price: 45, unit: "₹/bottle", image: "images/drinks-fanta.jpg", category: "drinks" },
    { id: 229, name: "Coca Cola", price: 95, unit: "₹/bottle", image: "images/drinks-coca-cola.jpg", category: "drinks" },
    { id: 230, name: "Red Bull", price: 95, unit: "₹/can", image: "images/drinks-red-bull.jpg", category: "drinks" },
    { id: 231, name: "Thums Up", price: 45, unit: "₹/bottle", image: "images/drinks-thums-up.jpg", category: "drinks" },
    { id: 232, name: "Pepsi", price: 45, unit: "₹/bottle", image: "images/drinks-pepsi.jpg", category: "drinks" }
    ]
};
// Function to render products (filtered by category or all)
function renderProducts(category = 'all') {
    const container = document.getElementById('product-grid');
    if (!container) return; // Only render if grid exists (home or shop page)

    container.innerHTML = ''; // Clear existing products

    let filteredProducts = [];
    if (category === 'all') {
        // Show all products from all categories
        for (let cat in products) {
            filteredProducts = filteredProducts.concat(products[cat]);
        }
    } else {
        // Show products from specific category
        filteredProducts = products[category] || [];
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = '<p>No products found in this category.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.setAttribute('data-category', product.category);
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <p>${product.price} ${product.unit}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        container.appendChild(card);
    });
}

// Filter products by category (hides/shows existing cards)
function filterProducts(category) {
    const allProducts = document.querySelectorAll('.product-card');
    allProducts.forEach(product => {
        const productCategory = product.getAttribute('data-category');
        if (category === 'all' || productCategory === category) {
            product.style.display = 'block';
            product.classList.add('fade-in'); // Add animation
        } else {
            product.style.display = 'none';
        }
    });

    // If on shop page, also update the rendered products for consistency
    if (document.getElementById('shop-categories')) {
        renderProducts(category);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Render all products initially
    renderProducts('all');

    // If on shop page, set up category filters (optional: mirror home categories)
    const shopCategories = document.getElementById('shop-categories');
    if (shopCategories) {
        // You can dynamically add more category cards here if needed
        renderProducts('all'); // Default to all on shop
    }
});