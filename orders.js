// FishIt - Orders Functions

function renderOrders() {
    const activeContainer = document.getElementById('orders-active-list');
    const historyContainer = document.getElementById('orders-history-list');
    activeContainer.innerHTML = '';
    historyContainer.innerHTML = '';

    const activeOrders = state.orders.filter(o => o.status === 'active');
    const historyOrders = state.orders.filter(o => o.status === 'history');

    const createOrderCard = (order) => `
        <div class="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4 items-start md:items-center">
            <img src="${order.item.image}" class="w-20 h-20 rounded-lg object-cover bg-gray-200">
            <div class="flex-1">
                <div class="flex justify-between items-start mb-1">
                    <h3 class="font-bold text-gray-900">${order.item.name}</h3>
                    <span class="text-xs px-2 py-1 rounded-full ${order.statusText === 'Selesai' ? 'bg-gray-100 text-gray-600' : 'bg-orange-100 text-orange-700'} font-bold">
                        ${order.statusText}
                    </span>
                </div>
                <p class="text-sm text-gray-500 mb-2">Pemilik: ${order.item.owner}</p>
                <p class="text-sm text-gray-500">Tgl: ${order.date}</p>
            </div>
            <div class="flex gap-2 w-full md:w-auto mt-2 md:mt-0">
                <button onclick="openChat('${order.item.owner}')" class="flex-1 md:flex-none px-4 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50">Chat</button>
                ${order.status === 'active' ? `<button class="flex-1 md:flex-none px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-bold hover:bg-green-700">Selesai</button>` : ''}
            </div>
        </div>
    `;

    if (activeOrders.length === 0) {
        activeContainer.innerHTML = '<p class="text-gray-500 text-center py-8">Tidak ada pesanan aktif.</p>';
    } else {
        activeOrders.forEach(o => activeContainer.innerHTML += createOrderCard(o));
    }

    if (historyOrders.length === 0) {
        historyContainer.innerHTML = '<p class="text-gray-500 text-center py-8">Belum ada riwayat pesanan.</p>';
    } else {
        historyOrders.forEach(o => historyContainer.innerHTML += createOrderCard(o));
    }
}

function switchOrderTab(tab) {
    const activeList = document.getElementById('orders-active-list');
    const historyList = document.getElementById('orders-history-list');
    const tabActive = document.getElementById('tab-active');
    const tabHistory = document.getElementById('tab-history');

    if (tab === 'active') {
        activeList.classList.remove('hidden');
        historyList.classList.add('hidden');
        tabActive.className = "pb-2 px-1 text-orange-600 font-bold border-b-2 border-orange-600 transition";
        tabHistory.className = "pb-2 px-1 text-gray-500 font-medium hover:text-gray-700 transition";
    } else {
        activeList.classList.add('hidden');
        historyList.classList.remove('hidden');
        tabHistory.className = "pb-2 px-1 text-orange-600 font-bold border-b-2 border-orange-600 transition";
        tabActive.className = "pb-2 px-1 text-gray-500 font-medium hover:text-gray-700 transition";
    }
}
