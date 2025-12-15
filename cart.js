// FishIt - Cart Functions

function addToCart(id) {
    const item = items.find(i => i.id === id);
    if(state.cart.find(i => i.id === id)) { 
        Swal.fire({ 
            icon: 'info', 
            text: 'Sudah ada di keranjang', 
            confirmButtonColor: '#EA580C', 
            timer: 1000 
        }); 
        return; 
    }
    state.cart.push(item);
    updateCartBadge();
    const Toast = Swal.mixin({ 
        toast: true, 
        position: 'bottom-end', 
        showConfirmButton: false, 
        timer: 3000 
    });
    Toast.fire({ 
        icon: 'success', 
        title: 'Ditambahkan ke keranjang' 
    });
}

function removeFromCart(index) { 
    state.cart.splice(index, 1); 
    renderCartItems(); 
    updateCartBadge(); 
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    const panel = document.getElementById('cart-panel');
    if (modal.classList.contains('hidden')) { 
        modal.classList.remove('hidden'); 
        setTimeout(() => panel.classList.remove('translate-x-full'), 10); 
        renderCartItems(); 
    } else { 
        panel.classList.add('translate-x-full'); 
        setTimeout(() => modal.classList.add('hidden'), 300); 
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items'); 
    container.innerHTML = ''; 
    let total = 0;
    if (state.cart.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 mt-10">Kosong</p>';
    } else {
        state.cart.forEach((item, index) => {
            total += item.price;
            const el = document.createElement('div'); 
            el.className = 'flex gap-4 mb-4 bg-white p-3 rounded-xl border border-gray-100 shadow-sm';
            el.innerHTML = `
                <img src="${item.image}" class="w-16 h-16 rounded-lg object-cover">
                <div class="flex-1">
                    <h4 class="font-bold text-gray-800 text-sm line-clamp-1">${item.name}</h4>
                    <p class="text-orange-600 font-bold text-sm">Rp ${item.price.toLocaleString()}</p>
                </div>
                <button onclick="removeFromCart(${index})" class="text-gray-400 hover:text-red-500">✕</button>
            `;
            container.appendChild(el);
        });
    }
    document.getElementById('cart-total').innerText = 'Rp ' + total.toLocaleString();
}

function updateCartBadge() { 
    const el = document.getElementById('cart-badge'); 
    if(el) { 
        el.innerText = state.cart.length; 
        state.cart.length > 0 ? el.classList.remove('scale-0') : el.classList.add('scale-0'); 
    } 
}

function checkout() {
    if(state.cart.length === 0) return;
    toggleCart();
    Swal.fire({
        title: 'Konfirmasi Peminjaman',
        html: `Anda akan meminjam <b>${state.cart.length} barang</b>.<br>Pemilik akan diberitahu.`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#EA580C',
        confirmButtonText: 'Ajukan Sekarang'
    }).then((result) => {
        if (result.isConfirmed) {
            state.cart.forEach(item => {
                state.orders.unshift({
                    id: 'ORD-' + Math.floor(Math.random() * 10000),
                    item: item,
                    status: 'active',
                    date: new Date().toLocaleDateString('id-ID'),
                    statusText: 'Menunggu Konfirmasi'
                });
            });
            
            state.cart = [];
            updateCartBadge();
            Swal.fire('Berhasil!', 'Pesanan telah masuk ke daftar "Sedang Berjalan".', 'success')
                .then(() => navigateTo('orders'));
        }
    });
}
