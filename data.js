// FishIt - Data Generator & Mock Data

const imagePool = {
    photography: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519183071298-a2962feb14f4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1520390138845-fd2d229dd552?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1554048612-387768052bf7?auto=format&fit=crop&w=800&q=80"
    ],
    electronics: [
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80"
    ],
    books: [
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=800&q=80"
    ],
    outdoor: [
        "https://images.unsplash.com/photo-1504280506541-aca1d3d89b9e?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1537225228614-56cc3556d7ed?auto=format&fit=crop&w=800&q=80"
    ],
    music: [
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1507838153414-b4b713384ebd?auto=format&fit=crop&w=800&q=80"
    ]
};

const names = {
    photography: ["Canon EOS 600D", "Sony A6000", "Lensa Fix 50mm", "Ring Light RGB", "Tripod Takara", "GoPro Hero 8", "Fujifilm X-T20", "Stabilizer Gimbal", "Reflector 5-in-1"],
    electronics: ["MacBook Air M1", "iPad Gen 9", "Projector Epson", "Speaker JBL Go", "Powerbank 20k mAh", "Kabel HDMI 5m", "Wacom Intuos", "Calculator Scientific", "Terminal Colokan"],
    books: ["Kalkulus Purcell", "Biologi Campbell", "Hukum Perdata", "Novel Tere Liye", "Komik One Piece", "Psikologi Dasar", "Kamus Oxford", "Buku Catatan Grid", "Modul Praktikum"],
    outdoor: ["Tenda Kapasitas 4", "Carrier Eiger 60L", "Sepatu Gunung Sz 42", "Kompor Portable", "Hammock Single", "Matras Yoga", "Headlamp LED", "Nesting Set Masak"],
    music: ["Gitar Akustik Yamaha", "Ukulele Soprano", "Keyboard Casio", "Biola Student", "Cajon Akustik", "Amplifier Mini", "Stand Partitur"]
};

const conditions = ["Mulus", "Lecet Pemakaian", "Like New", "Jarang Pakai", "Fullset"];
const faculties = ["Fasilkom", "Teknik", "FISIP", "FEB", "FIB", "Psikologi", "MIPA", "Hukum", "Vokasi"];
const studentNames = ["Budi", "Siti", "Andi", "Dewi", "Rian", "Putri", "Kevin", "Nisa", "Reza", "Sarah", "Dimas", "Lia"];

function generateMockData(count) {
    const data = [];
    for (let i = 1; i <= count; i++) {
        const cats = Object.keys(imagePool);
        const category = cats[Math.floor(Math.random() * cats.length)];
        
        const itemNameBase = names[category][Math.floor(Math.random() * names[category].length)];
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        const itemName = `${itemNameBase} (${condition})`;
        
        const imgList = imagePool[category];
        const image = imgList[Math.floor(Math.random() * imgList.length)];
        
        const ownerName = studentNames[Math.floor(Math.random() * studentNames.length)];
        const ownerFac = faculties[Math.floor(Math.random() * faculties.length)];
        const owner = `${ownerName} (${ownerFac})`;

        let minPrice = 5000;
        let maxPrice = 150000;
        if(category === 'electronics' || category === 'photography') {
            minPrice = 25000;
            maxPrice = 250000;
        }
        const price = Math.floor(Math.random() * ((maxPrice - minPrice) / 5000)) * 5000 + minPrice;

        data.push({
            id: i,
            name: itemName,
            category: category,
            price: price,
            image: image,
            owner: owner
        });
    }
    return data;
}

const items = generateMockData(1000);

// Initialize mock user data
function initMockUserData() {
    state.orders = [
        { id: 'ORD-001', item: items[0], status: 'history', date: '2023-10-15', statusText: 'Selesai' },
        { id: 'ORD-002', item: items[5], status: 'active', date: '2023-11-20', statusText: 'Sedang Dipinjam' },
        { id: 'ORD-003', item: items[10], status: 'active', date: '2023-11-21', statusText: 'Menunggu Konfirmasi' }
    ];

    state.chats = [
        {
            owner: items[0].owner,
            lastMessage: "Oke kak, terima kasih ya.",
            timestamp: "Kemarin",
            messages: [
                { text: "Halo kak, barang ready?", isMe: true },
                { text: "Ready kak, mau sewa kapan?", isMe: false },
                { text: "Besok bisa COD di kantin?", isMe: true },
                { text: "Bisa kak, jam 1 siang ya.", isMe: false },
                { text: "Oke kak, terima kasih ya.", isMe: true }
            ]
        },
        {
            owner: items[5].owner,
            lastMessage: "Jangan lupa dikembalikan besok ya",
            timestamp: "10:30",
            messages: [
                { text: "Kak, tendanya lengkap pasak kan?", isMe: true },
                { text: "Lengkap kok aman.", isMe: false },
                { text: "Jangan lupa dikembalikan besok ya", isMe: false }
            ]
        }
    ];
}
