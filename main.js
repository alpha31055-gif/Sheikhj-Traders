// Product Data
const products = [
    // Mobiles
    { id: 1, name: "iPhone 13 Pro", brand: "Apple", category: "Mobiles", price: 95000, image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=400" },
    { id: 2, name: "Galaxy S22 Ultra", brand: "Samsung", category: "Mobiles", price: 88000, image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&q=80&w=400" },
    { id: 3, name: "Oppo Reno 8", brand: "Oppo", category: "Mobiles", price: 72000, image: "https://images.unsplash.com/photo-1592890288564-76628a30a657?auto=format&fit=crop&q=80&w=400" },

    // Laptops & PCs
    { id: 10, name: "MacBook Air M2", brand: "Apple", category: "Laptops", price: 98000, image: "https://images.unsplash.com/photo-1517336714460-4c50d917f165?auto=format&fit=crop&q=80&w=400" },
    { id: 11, name: "Dell XPS 13", brand: "Dell", category: "Laptops", price: 85000, image: "https://images.unsplash.com/photo-1593642632823-8f785bc67e73?auto=format&fit=crop&q=80&w=400" },
    { id: 12, name: "Gaming PC R1", brand: "Custom", category: "PCs", price: 75000, image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&q=80&w=400" },

    // Accessories
    { id: 20, name: "AirPods Pro 2", brand: "Apple", category: "Accessories", price: 42000, image: "https://images.unsplash.com/photo-1588423770109-910924944d67?auto=format&fit=crop&q=80&w=400" },
    { id: 21, name: "Samsung Buds Review", brand: "Samsung", category: "Accessories", price: 32000, image: "https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?auto=format&fit=crop&q=80&w=400" },
    { id: 22, name: "Sony Handsfree", brand: "Sony", category: "Accessories", price: 15000, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400" },

    // More Mobiles
    { id: 6, name: "iPhone 11", brand: "Apple", category: "Mobiles", price: 68000, image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=400" },
    { id: 7, name: "Galaxy A53", brand: "Samsung", category: "Mobiles", price: 52000, image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&q=80&w=400" },
    { id: 8, name: "Realme C35", brand: "Realme", category: "Mobiles", price: 35000, image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400" }
];

// Initialize Lucide Icons
lucide.createIcons();

// DOM Elements
const productGrid = document.getElementById('product-grid');
const priceFilter = document.getElementById('price-filter');
const priceDisplay = document.getElementById('price-display');
const brandFilters = document.querySelectorAll('.brand-chip');
const categoryFilters = document.querySelectorAll('.cat-chip');
const searchInput = document.getElementById('search-input');

let currentBrand = 'All';
let currentCategory = 'All';
let searchQuery = '';

// Render Products
function renderProducts() {
    const maxPrice = priceFilter.value;
    const filtered = products.filter(p => {
        const matchesBrand = currentBrand === 'All' || p.brand === currentBrand;
        const matchesCategory = currentCategory === 'All' || p.category === currentCategory;
        const matchesPrice = p.price <= maxPrice;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesBrand && matchesCategory && matchesPrice && matchesSearch;
    });

    productGrid.innerHTML = filtered.length > 0 ? filtered.map(p => `
        <div class="product-card glass" data-id="${p.id}">
            <div class="brand-tag">${p.brand}</div>
            <img src="${p.image}" alt="${p.name}" class="product-img">
            <div class="product-info">
                <p class="product-cat">${p.category}</p>
                <h3 class="product-name">${p.name}</h3>
                <p class="product-price">Rs. ${p.price.toLocaleString()}</p>
                <div style="margin-top: 1rem;">
                    <a href="https://wa.me/923000000000?text=I'm%20interested%20in%20${encodeURIComponent(p.name)}" target="_blank" class="btn btn-primary btn-sm">Order on WhatsApp</a>
                </div>
            </div>
        </div>
    `).join('') : '<div class="no-results">No products found matching your criteria.</div>';

    // Animate products
    gsap.from(".product-card", {
        scale: 0.9,
        opacity: 0,
        y: 20,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out"
    });
}

// Initial Render
renderProducts();

// Listeners
searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
});

brandFilters.forEach(chip => {
    chip.addEventListener('click', () => {
        brandFilters.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentBrand = chip.dataset.brand;
        renderProducts();
    });
});

categoryFilters.forEach(chip => {
    chip.addEventListener('click', () => {
        categoryFilters.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        currentCategory = chip.dataset.category;
        renderProducts();
    });
});

priceFilter.addEventListener('input', (e) => {
    const value = e.target.value;
    priceDisplay.textContent = `${parseInt(value).toLocaleString()} PKR`;
    renderProducts();
});

// GSAP Animations
window.addEventListener('DOMContentLoaded', () => {
    // Hero Animation
    const tl = gsap.timeline();

    tl.from(".navbar", { y: -100, opacity: 0, duration: 1, ease: "power4.out" })
        .from(".sub-heading", { x: -50, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".main-heading", { x: -50, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-desc", { x: -50, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-actions", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
        .from(".hero-visual", { scale: 0.8, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=1");

    // Floating animation for hero image
    gsap.to("#hero-img", {
        y: 20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            document.querySelector('.navbar').style.padding = '0.5rem 0';
            document.querySelector('.navbar').style.background = 'rgba(0,0,0,0.8)';
        } else {
            document.querySelector('.navbar').style.padding = '1rem 0';
            document.querySelector('.navbar').style.background = 'var(--glass)';
        }
    });
});
