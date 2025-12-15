# FishIt - Struktur Proyek

Proyek FishIt telah dipisahkan dari satu file `main.html` menjadi beberapa file terstruktur untuk kemudahan maintenance dan scalability.

## 📁 Struktur File

```
FishIt/
├── index.html          # File HTML utama (struktur halaman)
├── styles.css          # Semua CSS styling
├── state.js            # Manajemen state aplikasi
├── data.js             # Data generator dan mock data
├── auth.js             # Fungsi autentikasi (login/logout)
├── cart.js             # Fungsi keranjang pembelian
├── orders.js           # Fungsi pesanan
├── chat.js             # Fungsi chat dan messaging
├── ui.js               # Fungsi UI dan navigasi
└── README.md           # File dokumentasi ini
```

## 📄 Penjelasan Setiap File

### 1. **index.html**
- File HTML utama yang berisi struktur halaman
- Menghubungkan semua CSS dan JavaScript
- Mencakup:
  - Navigation bar (responsive)
  - Landing page dengan hero section
  - Login page
  - Dashboard dengan item grid
  - Detail item page
  - Orders page
  - Chat page
  - Cart modal

### 2. **styles.css**
- Semua CSS styling untuk aplikasi
- Includes:
  - Gradient text styling
  - Blob animation
  - Page transition effects
  - Custom scrollbar styling
  - Chat bubble styling
  - Responsive design utilities

### 3. **state.js**
- Mengelola global state aplikasi
- Properties:
  - `isLoggedIn`: Status login user
  - `userEmail`: Email user yang login
  - `cart`: Array item di keranjang
  - `orders`: Array pesanan user
  - `chats`: Array chat conversations
  - `currentPage`, `itemsPerPage`: Pagination
  - `currentFilter`, `currentSearch`: Filter dan search
  - `activeChatOwner`: Chat yang sedang dibuka

### 4. **data.js**
- Menghasilkan dan menyimpan data mock
- Contains:
  - `imagePool`: Kumpulan URL gambar per kategori
  - `names`: Nama item per kategori
  - `conditions`: Kondisi barang
  - `faculties`, `studentNames`: Data dummy mahasiswa
  - `generateMockData()`: Fungsi generator 1000 barang
  - `initMockUserData()`: Inisialisasi order dan chat dummy

### 5. **auth.js**
- Menangani autentikasi user
- Functions:
  - `handleLogin(e)`: Verifikasi login dengan email kampus (.ac.id / .edu)
  - `handleLogout()`: Logout user dengan konfirmasi

### 6. **cart.js**
- Mengelola keranjang pembelian
- Functions:
  - `addToCart(id)`: Tambah item ke keranjang
  - `removeFromCart(index)`: Hapus item dari keranjang
  - `toggleCart()`: Buka/tutup cart modal
  - `renderCartItems()`: Render daftar item di keranjang
  - `updateCartBadge()`: Update badge counter
  - `checkout()`: Proses checkout dan buat order baru

### 7. **orders.js**
- Mengelola pesanan user
- Functions:
  - `renderOrders()`: Render list pesanan aktif dan history
  - `switchOrderTab(tab)`: Switch antara tab aktif dan history

### 8. **chat.js**
- Mengelola chat dan messaging
- Functions:
  - `renderChatList()`: Render daftar chat contacts
  - `openChat(ownerName)`: Buka chat dengan user tertentu
  - `renderConversation(ownerName)`: Render pesan-pesan dalam chat
  - `sendMessage(e)`: Kirim pesan baru
  - `closeChatRoom()`: Tutup chat room (mobile)
  - `openChatFromDetail()`: Buka chat dari detail item page

### 9. **ui.js**
- Mengelola navigasi dan rendering UI
- Functions:
  - `navigateTo(viewId)`: Switch antar halaman/view
  - `updateNavbar()`: Update navbar berdasarkan login status
  - `getFilteredItems()`: Filter items berdasarkan kategori dan search
  - `renderDashboard(append)`: Render grid item di dashboard
  - `loadMoreItems()`: Load more items dengan pagination
  - `viewItemDetail(id)`: Tampilkan detail item

## 🚀 Cara Menggunakan

1. **Buka aplikasi:**
   - Double-click `index.html` atau buka melalui browser
   - Atau gunakan live server untuk development

2. **Login:**
   - Gunakan email dengan domain `.ac.id` atau `.edu`
   - Password bisa apa saja (dummy authentication)

3. **Browsing Items:**
   - Lihat item di dashboard
   - Gunakan search dan filter kategori
   - Click item untuk melihat detail

4. **Keranjang & Checkout:**
   - Click "+ Pinjam" untuk add ke keranjang
   - Click icon keranjang untuk melihat cart
   - Click "Ajukan Peminjaman" untuk checkout

5. **Pesanan:**
   - Lihat pesanan aktif dan history
   - Chat dengan pemilik barang

6. **Chat:**
   - Buka chat dari item detail atau menu
   - Kirim pesan real-time (dengan auto-reply dummy)

## 🎨 Features

✅ Responsive Design (Mobile, Tablet, Desktop)
✅ Dark Mode Compatible (Tailwind)
✅ Smooth Page Transitions
✅ Search & Filter Items
✅ Shopping Cart System
✅ Order Management
✅ Chat Messaging
✅ Campus Email Verification
✅ Beautiful UI dengan Tailwind CSS
✅ Sweet Alert Notifications

## 🔧 Development Tips

- **Menambah Fitur Baru:** Buat file JS baru untuk setiap fitur besar
- **Styling:** Edit `styles.css` atau gunakan Tailwind classes di HTML
- **State Management:** Update `state.js` jika perlu menambah state baru
- **Backend Integration:** Ganti `generateMockData()` dengan API calls

## 📦 Dependencies

- **Tailwind CSS:** Styling (via CDN)
- **SweetAlert2:** Notifications (via CDN)
- **Google Fonts (Poppins):** Typography (via CDN)

## 📝 Notes

- Semua data saat ini adalah mock data (generated)
- Chat menggunakan auto-reply dummy
- Belum ada backend/database
- Cocok untuk prototype dan learning

---
**Created:** 15 December 2025
**Version:** 1.0.0
