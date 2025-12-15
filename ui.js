// FishIt - Navigation & UI Functions

function navigateTo(viewId) {
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
    const target = document.getElementById(`view-${viewId}`);
    if (target) {
        target.classList.add('active');
        window.scrollTo(0, 0);
    }
    updateNavbar();

    if(viewId === 'orders') renderOrders();
    if(viewId === 'chat') renderChatList();
}

function updateNavbar() {
    const navContainer = document.getElementById('nav-menu');
    const mobileContainer = document.getElementById('mobile-menu');
    
    let html = '';
    let mobileHtml = '';

    if (!state.isLoggedIn) {
        html = `
            <a href="#" onclick="navigateTo('landing')" class="text-gray-600 hover:text-orange-600 font-medium">Beranda</a>
            <a href="#keunggulan" class="text-gray-600 hover:text-orange-600 font-medium">Keunggulan</a>
            <button onclick="navigateTo('login')" class="px-5 py-2 bg-orange-600 text-white rounded-full font-medium hover:bg-orange-700 transition shadow-lg shadow-orange-500/30">Masuk</button>
        `;
        mobileHtml = `
            <button onclick="navigateTo('landing')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50">Beranda</button>
            <button onclick="navigateTo('login')" class="block w-full text-left px-4 py-2 text-orange-600 font-bold">Masuk</button>
        `;
    } else {
        html = `
            <a href="#" onclick="navigateTo('dashboard')" class="text-gray-600 hover:text-orange-600 font-medium">Jelajah</a>
            <a href="#" onclick="navigateTo('orders')" class="text-gray-600 hover:text-orange-600 font-medium">Pesanan</a>
            <a href="#" onclick="navigateTo('chat')" class="text-gray-600 hover:text-orange-600 font-medium relative">
                Chat
                <span class="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            </a>
            <button onclick="toggleCart()" class="relative text-gray-600 hover:text-orange-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                <span id="cart-badge" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full scale-0 transition-transform">${state.cart.length}</span>
            </button>
            <div class="flex items-center gap-3 ml-2">
                <div class="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold border border-orange-200">
                    ${state.userEmail.charAt(0).toUpperCase()}
                </div>
                <button onclick="handleLogout()" class="text-sm text-gray-500 hover:text-red-500">Keluar</button>
            </div>
        `;
        mobileHtml = `
            <button onclick="navigateTo('dashboard')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50">Jelajah</button>
            <button onclick="navigateTo('orders')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50">Pesanan Saya</button>
            <button onclick="navigateTo('chat')" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50">Chat</button>
            <button onclick="toggleCart()" class="block w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50">Keranjang (${state.cart.length})</button>
            <button onclick="handleLogout()" class="block w-full text-left px-4 py-2 text-red-500">Keluar</button>
        `;
    }

    navContainer.innerHTML = html;
    mobileContainer.innerHTML = mobileHtml;
    updateCartBadge();
}

// Dashboard & Detail Functions
function getFilteredItems() {
    let result = items;
    if (state.currentFilter !== 'all') result = result.filter(item => item.category === state.currentFilter);
    if (state.currentSearch) result = result.filter(item => item.name.toLowerCase().includes(state.currentSearch.toLowerCase()));
    return result;
}

function renderDashboard(append = false) {
    const grid = document.getElementById('item-grid');
    if (!append) grid.innerHTML = '';
    const filteredData = getFilteredItems();
    const visibleCount = state.currentPage * state.itemsPerPage;
    let startIndex = append ? (state.currentPage - 1) * state.itemsPerPage : 0;
    const sliceToRender = filteredData.slice(startIndex, visibleCount);

    sliceToRender.forEach(item => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition group animate-blob-in cursor-pointer flex flex-col';
        card.innerHTML = `
            <div class="relative h-48 overflow-hidden bg-gray-200" onclick="viewItemDetail(${item.id})">
                <img src="${item.image}" loading="lazy" onerror="this.onerror=null; this.src='https://placehold.co/400x300?text=Gambar+Tidak+Tersedia';" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500">
                <div class="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-gray-600 shadow-sm">${item.owner}</div>
            </div>
            <div class="p-4 flex flex-col flex-1">
                <div class="text-xs text-orange-600 font-semibold uppercase tracking-wide mb-1">${item.category}</div>
                <h3 class="font-bold text-gray-900 mb-2 truncate group-hover:text-orange-600 transition" onclick="viewItemDetail(${item.id})">${item.name}</h3>
                <div class="flex justify-between items-end mt-auto pt-2">
                    <div><span class="text-lg font-bold text-gray-900">Rp ${item.price.toLocaleString()}</span><span class="text-xs text-gray-500">/hari</span></div>
                    <button onclick="addToCart(${item.id}); event.stopPropagation();" class="px-3 py-2 bg-orange-100 text-orange-700 rounded-lg text-sm font-bold hover:bg-orange-600 hover:text-white transition z-10 relative">+ Pinjam</button>
                </div>
            </div>`;
        grid.appendChild(card);
    });
    
    const loadBtn = document.getElementById('load-more-btn');
    const loadingText = document.getElementById('loading-text');
    if (visibleCount >= filteredData.length) { loadBtn.classList.add('hidden'); loadingText.classList.remove('hidden'); } 
    else { loadBtn.classList.remove('hidden'); loadingText.classList.add('hidden'); }
}

function loadMoreItems() {
    const btn = document.getElementById('load-more-btn'); 
    btn.innerText = "Memuat..."; 
    btn.disabled = true;
    setTimeout(() => { 
        state.currentPage++; 
        renderDashboard(true); 
        btn.innerText = "Muat Lebih Banyak"; 
        btn.disabled = false; 
    }, 500);
}

function viewItemDetail(id) {
    const item = items.find(i => i.id === id);
    if (!item) return;
    document.getElementById('detail-image').src = item.image;
    document.getElementById('detail-category').innerText = item.category;
    document.getElementById('detail-name').innerText = item.name;
    document.getElementById('detail-price').innerText = `Rp ${item.price.toLocaleString()}`;
    document.getElementById('detail-owner').innerText = item.owner;
    document.getElementById('detail-desc').innerText = `Barang ${item.category} yang sangat terawat milik ${item.owner}. Cocok untuk kebutuhan mahasiswa. Disewakan karena sedang tidak dipakai.`;
    
    document.getElementById('detail-add-btn').onclick = () => addToCart(item.id);
    state.activeChatOwner = item.owner;
    navigateTo('detail');
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    const categoryFilter = document.getElementById('category-filter');
    const searchInput = document.getElementById('search-input');

    if (categoryFilter) {
        categoryFilter.addEventListener('change', (e) => { 
            state.currentFilter = e.target.value; 
            state.currentPage = 1; 
            renderDashboard(false); 
        });
    }

    let debounceTimer;
    if (searchInput) {
        searchInput.addEventListener('input', (e) => { 
            clearTimeout(debounceTimer); 
            debounceTimer = setTimeout(() => { 
                state.currentSearch = e.target.value; 
                state.currentPage = 1; 
                renderDashboard(false); 
            }, 300); 
        });
    }

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        });
    }

    updateNavbar();
});
