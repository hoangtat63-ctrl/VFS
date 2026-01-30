// ============ STATE MANAGEMENT ============
let currentUser = null;
let currentPage = 1;
let itemsPerPage = 10;
let activeCategory = 'All';
let searchQuery = '';
let cart = [];
let myVouchers = [];
let activeVoucher = null;
let purchaseHistory = [];
let vfpBalance = 0;
let vfpTransactions = [];
let chatMessages = [];
let isVFVMember = false;
let deliveryType = 'standard';
let autoCollectInterval = null;
let autoCollectTimer = 360; // 6 minutes in seconds
let currentTheme = 'light';

// ============ PRODUCTS DATA ============
const productsData = [
    {id:1, name:'iPhone 15 Pro Max 256GB', price:29990000, img:'https://images.unsplash.com/photo-1696446702562-435978fe1a81?w=400', category:'Điện tử', desc:'Flagship mới nhất từ Apple với chip A17 Pro, camera 48MP, titanium design cao cấp.', rating:4.9, sold:1250, loc:'TP.HCM'},
    {id:2, name:'Samsung Galaxy S24 Ultra', price:27990000, img:'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400', category:'Điện tử', desc:'Smartphone Android flagship với S Pen, camera 200MP và màn hình Dynamic AMOLED 2X.', rating:4.8, sold:980, loc:'Hà Nội'},
    {id:3, name:'MacBook Air M3 2024', price:32990000, img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400', category:'Điện tử', desc:'Laptop siêu mỏng nhẹ với chip M3 mạnh mẽ, pin 18 giờ, màn hình Liquid Retina.', rating:4.9, sold:650, loc:'TP.HCM'},
    {id:4, name:'Sony WH-1000XM5', price:8990000, img:'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400', category:'Điện tử', desc:'Tai nghe chống ồn hàng đầu với âm thanh Hi-Res, pin 30 giờ, thiết kế premium.', rating:4.9, sold:2100, loc:'Hà Nội'},
    {id:5, name:'iPad Pro 12.9 M2', price:25990000, img:'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400', category:'Điện tử', desc:'Tablet chuyên nghiệp với màn hình Liquid Retina XDR, chip M2, hỗ trợ Apple Pencil 2.', rating:4.8, sold:580, loc:'Đà Nẵng'},
    {id:6, name:'Nike Air Jordan 1 High', price:4590000, img:'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=400', category:'Thời trang', desc:'Giày sneaker huyền thoại với thiết kế cổ điển, chất liệu da cao cấp, đế cao su bền bỉ.', rating:4.7, sold:3200, loc:'TP.HCM'},
    {id:7, name:'Áo Polo Nam Premium', price:399000, img:'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400', category:'Thời trang', desc:'Áo polo cotton 100% cao cấp, form dáng Hàn Quốc, nhiều màu sắc, thấm hút mồ hôi tốt.', rating:4.6, sold:5600, loc:'Hà Nội'},
    {id:8, name:'Túi Xách Da Nữ Luxury', price:1290000, img:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', category:'Thời trang', desc:'Túi xách da thật cao cấp, thiết kế sang trọng, nhiều ngăn tiện lợi, dây đeo chắc chắn.', rating:4.8, sold:1890, loc:'TP.HCM'},
    {id:9, name:'Đồng Hồ Casio G-Shock', price:3290000, img:'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400', category:'Thời trang', desc:'Đồng hồ thể thao chống nước 200m, đa chức năng, pin 5 năm, thiết kế mạnh mẽ.', rating:4.7, sold:2340, loc:'Đà Nẵng'},
    {id:10, name:'Quần Jean Nam Slim Fit', price:549000, img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', category:'Thời trang', desc:'Quần jean co giãn 4 chiều, form slim fit ôm dáng, chất vải bền đẹp, không phai màu.', rating:4.5, sold:4200, loc:'Hà Nội'},
    {id:11, name:'Estée Lauder Advanced Night Repair', price:2590000, img:'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400', category:'Mỹ phẩm', desc:'Serum chống lão hóa huyền thoại, phục hồi da ban đêm, làm mờ nếp nhăn hiệu quả.', rating:4.9, sold:1560, loc:'TP.HCM'},
    {id:12, name:'Son Dior Addict Lip Glow', price:890000, img:'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400', category:'Mỹ phẩm', desc:'Son dưỡng màu tự nhiên, công thức Color Reviver, dưỡng ẩm 24h, finish mượt mịn.', rating:4.8, sold:3890, loc:'Hà Nội'},
    {id:13, name:'Nước Hoa Chanel N°5', price:3290000, img:'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400', category:'Mỹ phẩm', desc:'Nước hoa huyền thoại với hương thơm quyến rũ, lưu hương lâu, chai sang trọng.', rating:4.9, sold:2100, loc:'TP.HCM'},
    {id:14, name:'La Roche-Posay Anthelios Sunscreen', price:459000, img:'https://images.unsplash.com/photo-1556228852-80a43e13aee9?w=400', category:'Mỹ phẩm', desc:'Kem chống nắng SPF50+ cho da nhạy cảm, không gây nhờn rít, chống tia UV hiệu quả.', rating:4.7, sold:6700, loc:'Đà Nẵng'},
    {id:15, name:'Innisfree Green Tea Foam Cleanser', price:189000, img:'https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400', category:'Mỹ phẩm', desc:'Sữa rửa mặt trà xanh Jeju, làm sạch sâu, dưỡng ẩm, phù hợp mọi loại da.', rating:4.6, sold:12400, loc:'Hà Nội'},
    {id:16, name:'Nồi Cơm Điện Tử Sharp 1.8L', price:1890000, img:'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400', category:'Gia dụng', desc:'Nồi cơm cao cấp với 7 chế độ nấu, lòng nồi chống dính, timer 24h tiện lợi.', rating:4.7, sold:3200, loc:'TP.HCM'},
    {id:17, name:'Máy Lọc Không Khí Xiaomi', price:2990000, img:'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400', category:'Gia dụng', desc:'Lọc không khí thông minh với 3 lớp lọc HEPA, diện tích 48m², điều khiển app.', rating:4.8, sold:1890, loc:'Hà Nội'},
    {id:18, name:'Bộ Nồi Chảo Tefal 5 Món', price:3490000, img:'https://images.unsplash.com/photo-1584990347449-39b4aa97f737?w=400', category:'Gia dụng', desc:'Bộ nồi chảo chống dính cao cấp, đáy từ 3 lớp, tay cầm chịu nhiệt, bền đẹp.', rating:4.7, sold:2670, loc:'Đà Nẵng'},
    {id:19, name:'Máy Xay Sinh Tố Philips', price:1290000, img:'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400', category:'Gia dụng', desc:'Máy xay đa năng 600W, cối thủy tinh 1.5L, lưỡi dao inox 304, xay mịn nhanh.', rating:4.6, sold:5400, loc:'TP.HCM'},
    {id:20, name:'Bàn Ủi Hơi Nước Panasonic', price:890000, img:'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=400', category:'Gia dụng', desc:'Bàn ủi công nghệ hơi nước mạnh, đế Teflon chống dính, tự động ngắt an toàn.', rating:4.5, sold:4100, loc:'Hà Nội'},
    {id:21, name:'Bình Giữ Nhiệt Stanley 1L', price:1290000, img:'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', category:'Vật dụng', desc:'Bình giữ nhiệt cao cấp, giữ lạnh 24h/nóng 12h, inox 304, thiết kế chắc chắn.', rating:4.8, sold:2890, loc:'TP.HCM'},
    {id:22, name:'Ba Lô Laptop The North Face', price:2490000, img:'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', category:'Vật dụng', desc:'Ba lô chống nước cao cấp, ngăn laptop 15.6", thiết kế ergonomic, đệm lưng thoáng khí.', rating:4.7, sold:1950, loc:'Hà Nội'},
    {id:23, name:'Ô Dù Tự Động Chống Lật', price:249000, img:'https://images.unsplash.com/photo-1585681316047-99674bb8608b?w=400', category:'Vật dụng', desc:'Ô dù gấp tự động, chống lật gió mạnh, vải chống tia UV, nhỏ gọn tiện lợi.', rating:4.5, sold:8900, loc:'Đà Nẵng'},
    {id:24, name:'Khăn Tắm Khách Sạn 5 Sao', price:199000, img:'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400', category:'Vật dụng', desc:'Khăn tắm cotton 100%, thấm hút cực tốt, mềm mại, kháng khuẩn, size 70x140cm.', rating:4.6, sold:6700, loc:'TP.HCM'},
    {id:25, name:'Cân Điện Tử Xiaomi Scale 2', price:349000, img:'https://images.unsplash.com/photo-1576671081837-49000212a370?w=400', category:'Vật dụng', desc:'Cân thông minh đo 10 chỉ số cơ thể, kết nối Mi Fit app, màn hình LED ẩn.', rating:4.7, sold:4200, loc:'Hà Nội'}
];

// ============ VOUCHER TYPES ============
const voucherTypes = {
    freeship: [
        {code:'FREESHIP20K', desc:'Miễn phí ship đơn từ 200K', type:'freeship', minOrder:200000, value:30000},
        {code:'FREESHIP50K', desc:'Miễn phí ship đơn từ 500K', type:'freeship', minOrder:500000, value:30000},
        {code:'FREESHIP100K', desc:'Miễn phí ship đơn từ 1 triệu', type:'freeship', minOrder:1000000, value:30000}
    ],
    category: [
        {code:'TECH50K', desc:'Giảm 50K cho Điện tử', type:'category', category:'Điện tử', value:50000, minOrder:500000},
        {code:'FASHION30K', desc:'Giảm 30K cho Thời trang', type:'category', category:'Thời trang', value:30000, minOrder:300000},
        {code:'BEAUTY40K', desc:'Giảm 40K cho Mỹ phẩm', type:'category', category:'Mỹ phẩm', value:40000, minOrder:400000},
        {code:'HOME35K', desc:'Giảm 35K cho Gia dụng', type:'category', category:'Gia dụng', value:35000, minOrder:350000}
    ],
    general: [
        {code:'VINFAT100K', desc:'Giảm 100K cho đơn từ 1 triệu', type:'general', value:100000, minOrder:1000000},
        {code:'VINFAT200K', desc:'Giảm 200K cho đơn từ 2 triệu', type:'general', value:200000, minOrder:2000000},
        {code:'MEGA500K', desc:'Giảm 500K cho đơn từ 5 triệu', type:'general', value:500000, minOrder:5000000}
    ]
};

// ============ THEME MANAGEMENT ============
function toggleTheme() {
    const html = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const iconLight = document.getElementById('theme-icon-light');
    const iconDark = document.getElementById('theme-icon-dark');
    
    if (currentTheme === 'light') {
        html.setAttribute('data-theme', 'dark');
        toggle.classList.add('active');
        iconLight.classList.add('hidden');
        iconDark.classList.remove('hidden');
        currentTheme = 'dark';
        localStorage.setItem('theme', 'dark');
    } else {
        html.setAttribute('data-theme', 'light');
        toggle.classList.remove('active');
        iconLight.classList.remove('hidden');
        iconDark.classList.add('hidden');
        currentTheme = 'light';
        localStorage.setItem('theme', 'light');
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    currentTheme = savedTheme;
    const html = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const iconLight = document.getElementById('theme-icon-light');
    const iconDark = document.getElementById('theme-icon-dark');
    
    if (savedTheme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        toggle.classList.add('active');
        iconLight.classList.add('hidden');
        iconDark.classList.remove('hidden');
    }
}

// ============ VFV VIP MANAGEMENT ============
function toggleVFVModal() {
    const modal = document.getElementById('vfv-modal');
    const overlay = document.getElementById('overlay');
    
    if (modal.classList.contains('hidden')) {
        if (!currentUser) {
            alert('⚠️ Vui lòng đăng nhập để nâng cấp VFV VIP!');
            return;
        }
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        updateVFVStatus();
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function updateVFVStatus() {
    const statusDiv = document.getElementById('vfv-status');
    
    if (isVFVMember) {
        statusDiv.innerHTML = `
            <div class="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                <i class="fas fa-crown text-yellow-500 text-3xl mb-2"></i>
                <div class="font-black text-green-800">Bạn đã là thành viên VFV VIP!</div>
                <div class="text-xs text-green-600 mt-1">Đang hưởng đầy đủ đặc quyền</div>
            </div>
        `;
    } else {
        statusDiv.innerHTML = `
            <button onclick="upgradeToVFV()" class="w-full brand-gradient text-white font-bold py-4 rounded-lg hover:opacity-90 transition text-lg">
                <i class="fas fa-crown mr-2"></i>NÂNG CẤP NGAY
            </button>
        `;
    }
}

function upgradeToVFV() {
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập!');
        return;
    }
    
    const vfvCost = 99000;
    
    if (vfpBalance < vfvCost) {
        alert(`❌ Số dư không đủ!\n\nBạn cần ${formatMoney(vfvCost)} VFP để nâng cấp VFV VIP.\nSố dư hiện tại: ${formatMoney(vfpBalance)} VFP`);
        return;
    }
    
    if (confirm(`💳 Xác nhận nâng cấp VFV VIP?\n\nPhí: ${formatMoney(vfvCost)} VFP\n\nĐặc quyền:\n• Giảm 15% mọi đơn hàng\n• Tự động nhặt voucher mỗi 6-7 phút\n• Miễn phí giao hàng hỏa tốc\n• Hỗ trợ ưu tiên 24/7`)) {
        vfpBalance -= vfvCost;
        isVFVMember = true;
        
        vfpTransactions.unshift({
            type: 'withdraw',
            amount: vfvCost,
            desc: 'Nâng cấp VFV VIP',
            time: new Date().toLocaleString('vi-VN')
        });
        
        updateVFPDisplay();
        updateVFVUI();
        updateVFVStatus();
        
        // Start auto-collect vouchers
        startAutoCollect();
        
        alert('🎉 Chúc mừng!\n\nBạn đã nâng cấp VFV VIP thành công!\nĐang kích hoạt các đặc quyền...');
    }
}

function updateVFVUI() {
    const badge = document.getElementById('vfv-badge');
    const menuBtn = document.getElementById('vfv-menu-btn');
    const autoCollectDiv = document.getElementById('vfv-auto-collect');
    
    if (isVFVMember) {
        badge.classList.remove('hidden');
        menuBtn.innerHTML = '<i class="fas fa-crown mr-2 text-yellow-500"></i>Thành viên VIP';
        autoCollectDiv.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
        menuBtn.innerHTML = '<i class="fas fa-crown mr-2 text-yellow-500"></i>Nâng cấp VIP';
        autoCollectDiv.classList.add('hidden');
    }
}

function startAutoCollect() {
    if (autoCollectInterval) {
        clearInterval(autoCollectInterval);
    }
    
    autoCollectTimer = 360; // 6 minutes
    
    autoCollectInterval = setInterval(() => {
        autoCollectTimer--;
        
        const minutes = Math.floor(autoCollectTimer / 60);
        const seconds = autoCollectTimer % 60;
        const timerDisplay = document.getElementById('auto-collect-timer');
        if (timerDisplay) {
            timerDisplay.innerText = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        }
        
        if (autoCollectTimer <= 0) {
            // Auto collect all available vouchers
            autoCollectVouchers();
            autoCollectTimer = Math.floor(Math.random() * 60) + 360; // 6-7 minutes
        }
    }, 1000);
}

function autoCollectVouchers() {
    const voucherElements = document.querySelectorAll('#vouchers-grid .voucher-card');
    let collected = 0;
    
    voucherElements.forEach(elem => {
        const code = elem.dataset.code;
        if (code && !myVouchers.find(v => v.code === code)) {
            const voucher = findVoucherByCode(code);
            if (voucher) {
                myVouchers.push({...voucher});
                collected++;
            }
        }
    });
    
    if (collected > 0) {
        showNotification(`🎁 VFV VIP tự động nhặt ${collected} voucher!`, 'success');
    }
}

function showNotification(message, type = 'info') {
    const notif = document.createElement('div');
    notif.className = `fixed top-20 right-4 z-[200] px-6 py-3 rounded-lg shadow-lg text-white font-bold text-sm animate-slideInRight`;
    notif.style.animation = 'slideInRight 0.3s ease-out';
    
    if (type === 'success') {
        notif.classList.add('bg-green-500');
    } else if (type === 'error') {
        notif.classList.add('bg-red-500');
    } else {
        notif.classList.add('bg-blue-500');
    }
    
    notif.innerText = message;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// ============ DELIVERY MANAGEMENT ============
function updateDelivery() {
    const standardRadio = document.querySelector('input[name="delivery"][value="standard"]');
    const expressRadio = document.querySelector('input[name="delivery"][value="express"]');
    const expressNote = document.getElementById('express-note');
    
    if (expressRadio.checked) {
        deliveryType = 'express';
        expressNote.classList.remove('hidden');
        
        // Express delivery can't use vouchers
        if (activeVoucher) {
            activeVoucher = null;
            document.getElementById('selected-voucher-code').classList.add('hidden');
            showNotification('⚠️ Hỏa tốc không áp dụng voucher', 'error');
        }
    } else {
        deliveryType = 'standard';
        expressNote.classList.add('hidden');
    }
    
    calculateTotal();
}

function getShippingFee() {
    if (isVFVMember && deliveryType === 'express') {
        return 0; // VFV members get free express delivery
    }
    
    if (deliveryType === 'express') {
        return 50000;
    }
    
    return 30000;
}

// ============ UTILITY FUNCTIONS ============
function formatMoney(num) {
    return num.toLocaleString('vi-VN') + '₫';
}

function getFilteredProducts() {
    let filtered = productsData;
    
    if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(q) || 
            p.desc.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }
    
    return filtered;
}

// ============ RENDERING FUNCTIONS ============
function renderProducts() {
    const filtered = getFilteredProducts();
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageProducts = filtered.slice(start, end);
    
    const grid = document.getElementById('products-grid');
    if (pageProducts.length === 0) {
        grid.innerHTML = '<div class="col-span-full text-center py-12 text-gray-400"><i class="fas fa-inbox text-4xl mb-3"></i><div>Không tìm thấy sản phẩm phù hợp</div></div>';
        renderPagination(0);
        return;
    }
    
    grid.innerHTML = pageProducts.map(p => `
        <div class="bg-card rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden cursor-pointer border border-theme" onclick="openProductDetail(${p.id})">
            <div class="relative">
                <img src="${p.img}" alt="${p.name}" class="w-full h-40 object-cover">
                <div class="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
                    <i class="fas fa-fire"></i> HOT
                </div>
            </div>
            <div class="p-3">
                <div class="text-xs text-orange-600 font-bold mb-1">${p.category}</div>
                <h3 class="font-bold text-sm text-primary line-clamp-2 mb-2">${p.name}</h3>
                <div class="text-lg font-black text-gradient mb-2">${formatMoney(p.price)}</div>
                <div class="flex items-center justify-between text-xs text-secondary">
                    <span><i class="fas fa-star text-yellow-500"></i> ${p.rating}</span>
                    <span>Đã bán: ${p.sold}</span>
                </div>
                <div class="flex gap-2 mt-3">
                    <button onclick="event.stopPropagation(); addToCart(event, ${p.id})" class="flex-1 brand-gradient text-white py-2 rounded-lg text-xs font-bold hover:opacity-90 transition">
                        <i class="fas fa-cart-plus mr-1"></i>Thêm
                    </button>
                    <button onclick="event.stopPropagation(); instantBuy(${p.id})" class="flex-1 bg-green-500 text-white py-2 rounded-lg text-xs font-bold hover:bg-green-600 transition">
                        <i class="fas fa-bolt mr-1"></i>Mua ngay
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    renderPagination(filtered.length);
}

function renderPagination(total) {
    const totalPages = Math.ceil(total / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }
    
    let html = '';
    
    if (currentPage > 1) {
        html += `<button onclick="changePage(${currentPage - 1})" class="px-3 py-1 border border-theme rounded hover:bg-orange-500 hover:text-white transition text-primary">←</button>`;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `<button onclick="changePage(${i})" class="px-3 py-1 border border-theme rounded hover:bg-orange-500 hover:text-white transition ${i === currentPage ? 'active-page' : 'text-primary'}">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<span class="px-2 text-secondary">...</span>`;
        }
    }
    
    if (currentPage < totalPages) {
        html += `<button onclick="changePage(${currentPage + 1})" class="px-3 py-1 border border-theme rounded hover:bg-orange-500 hover:text-white transition text-primary">→</button>`;
    }
    
    pagination.innerHTML = html;
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const badge = document.getElementById('cart-badge');
    
    if (cart.length === 0) {
        container.innerHTML = '<div class="text-center py-8 text-secondary"><i class="fas fa-shopping-cart text-4xl mb-3 opacity-30"></i><div>Giỏ hàng trống</div></div>';
        badge.classList.add('hidden');
    } else {
        badge.classList.remove('hidden');
        badge.innerText = cart.length;
        
        container.innerHTML = cart.map((item, index) => `
            <div class="bg-secondary border border-theme rounded-xl p-3 flex gap-3">
                <img src="${item.img}" class="w-16 h-16 object-cover rounded-lg">
                <div class="flex-1 min-w-0">
                    <div class="font-bold text-xs text-primary line-clamp-2 mb-1">${item.name}</div>
                    <div class="text-sm font-black text-gradient">${formatMoney(item.price)}</div>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateQuantity(${index}, -1)" class="w-6 h-6 bg-gray-200 rounded text-xs hover:bg-gray-300">-</button>
                        <span class="text-xs font-bold text-primary">${item.qty}</span>
                        <button onclick="updateQuantity(${index}, 1)" class="w-6 h-6 bg-gray-200 rounded text-xs hover:bg-gray-300">+</button>
                        <button onclick="removeFromCart(${index})" class="ml-auto text-red-500 hover:text-red-700"><i class="fas fa-trash text-xs"></i></button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    calculateTotal();
}

function generateNewVouchers() {
    const vouchersGrid = document.getElementById('vouchers-grid');
    const allVouchers = [...voucherTypes.freeship, ...voucherTypes.category, ...voucherTypes.general];
    const randomVouchers = allVouchers.sort(() => Math.random() - 0.5).slice(0, 8);
    
    vouchersGrid.innerHTML = randomVouchers.map(v => {
        const isCollected = myVouchers.find(mv => mv.code === v.code);
        return `
            <div class="voucher-ticket voucher-card p-4 cursor-pointer hover:scale-105 transition" data-code="${v.code}" onclick="collectVoucher('${v.code}')">
                <div class="flex items-center gap-3 mb-2">
                    <div class="w-10 h-10 brand-gradient rounded-full flex items-center justify-center text-white font-black text-lg">
                        ${v.type === 'freeship' ? '🚚' : v.type === 'category' ? '🏷️' : '💰'}
                    </div>
                    <div class="flex-1">
                        <div class="font-black text-orange-600 text-sm">${v.code}</div>
                        <div class="text-xs text-secondary">${v.desc}</div>
                    </div>
                </div>
                ${isCollected ? 
                    '<div class="bg-green-100 text-green-700 text-xs font-bold py-1 px-2 rounded-full text-center"><i class="fas fa-check mr-1"></i>Đã lưu</div>' :
                    '<div class="bg-orange-500 text-white text-xs font-bold py-1 px-2 rounded-full text-center"><i class="fas fa-hand-pointer mr-1"></i>Nhấn để lưu</div>'
                }
            </div>
        `;
    }).join('');
}

function findVoucherByCode(code) {
    const allVouchers = [...voucherTypes.freeship, ...voucherTypes.category, ...voucherTypes.general];
    return allVouchers.find(v => v.code === code);
}

function collectVoucher(code) {
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập để lưu voucher!');
        return;
    }
    
    if (myVouchers.find(v => v.code === code)) {
        alert('ℹ️ Bạn đã lưu voucher này rồi!');
        return;
    }
    
    const voucher = findVoucherByCode(code);
    if (voucher) {
        myVouchers.push({...voucher});
        showNotification(`✅ Đã lưu voucher ${code}!`, 'success');
        generateNewVouchers();
    }
}

function calculateTotal() {
    const subtotalElem = document.getElementById('subtotal');
    const shippingFeeElem = document.getElementById('shipping-fee');
    const voucherDiscountElem = document.getElementById('voucher-discount');
    const voucherRow = document.getElementById('voucher-row');
    const vipDiscountElem = document.getElementById('vip-discount');
    const vipDiscountRow = document.getElementById('vip-discount-row');
    const totalElem = document.getElementById('total');
    const standardFeeElem = document.getElementById('standard-fee');
    const expressFeeElem = document.getElementById('express-fee');
    
    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let shippingFee = getShippingFee();
    let voucherDiscount = 0;
    let vipDiscount = 0;
    
    // VFV VIP discount (15%)
    if (isVFVMember) {
        vipDiscount = Math.floor(subtotal * 0.15);
        subtotal -= vipDiscount;
        vipDiscountRow.style.display = 'flex';
        vipDiscountElem.innerText = '-' + formatMoney(vipDiscount);
    } else {
        vipDiscountRow.style.display = 'none';
    }
    
    // Update shipping fee display
    if (isVFVMember && deliveryType === 'express') {
        expressFeeElem.innerHTML = '<span class="line-through text-gray-400">50,000₫</span> <span class="text-green-600 font-bold">Miễn phí VIP</span>';
    } else {
        expressFeeElem.innerText = '50,000₫';
    }
    standardFeeElem.innerText = '30,000₫';
    
    // Apply voucher if not express delivery
    if (activeVoucher && deliveryType !== 'express') {
        if (subtotal >= activeVoucher.minOrder) {
            if (activeVoucher.type === 'freeship') {
                voucherDiscount = Math.min(shippingFee, activeVoucher.value);
            } else if (activeVoucher.type === 'category') {
                const categoryTotal = cart
                    .filter(item => item.category === activeVoucher.category)
                    .reduce((sum, item) => sum + (item.price * item.qty), 0);
                
                if (categoryTotal >= activeVoucher.minOrder) {
                    voucherDiscount = activeVoucher.value;
                } else {
                    activeVoucher = null;
                    document.getElementById('selected-voucher-code').classList.add('hidden');
                }
            } else if (activeVoucher.type === 'general') {
                voucherDiscount = activeVoucher.value;
            }
        } else {
            activeVoucher = null;
            document.getElementById('selected-voucher-code').classList.add('hidden');
        }
    }
    
    if (voucherDiscount > 0) {
        voucherRow.style.display = 'flex';
        voucherDiscountElem.innerText = '-' + formatMoney(voucherDiscount);
    } else {
        voucherRow.style.display = 'none';
    }
    
    const total = Math.max(0, subtotal + shippingFee - voucherDiscount);
    
    subtotalElem.innerText = formatMoney(cart.reduce((sum, item) => sum + (item.price * item.qty), 0));
    shippingFeeElem.innerText = formatMoney(shippingFee);
    totalElem.innerText = formatMoney(total);
}

// ============ CART FUNCTIONS ============
function addToCart(event, productId) {
    if (event) event.stopPropagation();
    
    const product = productsData.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.qty++;
    } else {
        cart.push({...product, qty: 1});
    }
    
    renderCart();
    showNotification(`✅ Đã thêm ${product.name} vào giỏ hàng!`, 'success');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

function updateQuantity(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        removeFromCart(index);
    } else {
        renderCart();
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    if (sidebar.classList.contains('translate-x-full')) {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

function checkout() {
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập để thanh toán!');
        toggleCart();
        toggleAuthModal();
        return;
    }
    
    if (cart.length === 0) {
        alert('⚠️ Giỏ hàng trống!');
        return;
    }
    
    const total = parseInt(document.getElementById('total').innerText.replace(/[₫,]/g, ''));
    
    if (vfpBalance < total) {
        alert(`❌ Số dư không đủ!\n\nTổng thanh toán: ${formatMoney(total)}\nSố dư VFP: ${formatMoney(vfpBalance)}\n\nVui lòng nạp thêm VFP!`);
        return;
    }
    
    let deliveryText = deliveryType === 'express' ? 'Giao hàng HỎA TỐC (1-2 giờ)' : 'Giao hàng tiêu chuẩn (2-3 ngày)';
    let confirmText = `💳 XÁC NHẬN THANH TOÁN\n\n`;
    confirmText += `Tổng tiền: ${formatMoney(total)}\n`;
    confirmText += `Số dư sau thanh toán: ${formatMoney(vfpBalance - total)}\n`;
    confirmText += `Hình thức: ${deliveryText}\n`;
    
    if (activeVoucher) {
        confirmText += `Voucher: ${activeVoucher.code}\n`;
    }
    
    if (isVFVMember) {
        confirmText += `👑 Đã áp dụng ưu đãi VFV VIP\n`;
    }
    
    if (confirm(confirmText)) {
        vfpBalance -= total;
        
        const order = {
            items: [...cart],
            total: total,
            voucher: activeVoucher ? activeVoucher.code : null,
            vfvMember: isVFVMember,
            deliveryType: deliveryType,
            time: new Date().toLocaleString('vi-VN')
        };
        
        purchaseHistory.unshift(order);
        
        vfpTransactions.unshift({
            type: 'withdraw',
            amount: total,
            desc: `Thanh toán đơn hàng (${cart.length} sản phẩm)`,
            time: order.time
        });
        
        cart = [];
        activeVoucher = null;
        deliveryType = 'standard';
        
        updateVFPDisplay();
        renderCart();
        toggleCart();
        
        let successMsg = '🎉 Đặt hàng thành công!\n\n';
        successMsg += deliveryType === 'express' ? 
            '⚡ Đơn hàng HỎA TỐC của bạn sẽ được giao trong 1-2 giờ!' :
            '📦 Đơn hàng sẽ được giao trong 2-3 ngày!';
        
        alert(successMsg);
    }
}

function instantBuy(productId) {
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập để mua hàng!');
        toggleAuthModal();
        return;
    }
    
    const product = productsData.find(p => p.id === productId);
    window.instantBuyProduct = product;
    
    const content = document.getElementById('instant-buy-content');
    const shippingFee = 30000;
    const total = product.price + shippingFee;
    
    content.innerHTML = `
        <div class="flex gap-3 mb-4">
            <img src="${product.img}" class="w-20 h-20 object-cover rounded-lg">
            <div>
                <div class="font-bold text-sm text-primary mb-1">${product.name}</div>
                <div class="text-lg font-black text-gradient">${formatMoney(product.price)}</div>
            </div>
        </div>
        <div class="bg-secondary border-theme rounded-lg p-3 space-y-2 text-sm">
            <div class="flex justify-between text-secondary">
                <span>Giá sản phẩm:</span>
                <span>${formatMoney(product.price)}</span>
            </div>
            <div class="flex justify-between text-secondary">
                <span>Phí vận chuyển:</span>
                <span>${formatMoney(shippingFee)}</span>
            </div>
            <div class="flex justify-between font-black text-primary border-t border-theme pt-2">
                <span>Tổng cộng:</span>
                <span class="text-gradient">${formatMoney(total)}</span>
            </div>
        </div>
    `;
    
    toggleInstantBuyModal();
}

function confirmInstantBuy() {
    const product = window.instantBuyProduct;
    const shippingFee = 30000;
    const total = product.price + shippingFee;
    
    if (vfpBalance < total) {
        alert(`❌ Số dư không đủ!\n\nTổng thanh toán: ${formatMoney(total)}\nSố dư VFP: ${formatMoney(vfpBalance)}\n\nVui lòng nạp thêm VFP!`);
        return;
    }
    
    if (confirm(`💳 Xác nhận mua ngay?\n\nSản phẩm: ${product.name}\nTổng tiền: ${formatMoney(total)}`)) {
        vfpBalance -= total;
        
        const order = {
            items: [{...product, qty: 1}],
            total: total,
            voucher: null,
            vfvMember: isVFVMember,
            deliveryType: 'standard',
            time: new Date().toLocaleString('vi-VN')
        };
        
        purchaseHistory.unshift(order);
        
        vfpTransactions.unshift({
            type: 'withdraw',
            amount: total,
            desc: `Mua ngay: ${product.name}`,
            time: order.time
        });
        
        updateVFPDisplay();
        toggleInstantBuyModal();
        
        alert('🎉 Đặt hàng thành công!\n\n📦 Đơn hàng sẽ được giao trong 2-3 ngày!');
    }
}

// ============ MODAL FUNCTIONS ============
function toggleAuthModal() {
    const modal = document.getElementById('auth-modal');
    const overlay = document.getElementById('overlay');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function toggleHistoryModal() {
    const modal = document.getElementById('history-modal');
    const overlay = document.getElementById('overlay');
    
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập!');
        return;
    }
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        filterHistory('All');
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function toggleWalletModal() {
    const modal = document.getElementById('wallet-modal');
    const overlay = document.getElementById('overlay');
    
    if (!currentUser) {
        alert('⚠️ Vui lòng đăng nhập!');
        return;
    }
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        updateVFPDisplay();
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function toggleInstantBuyModal() {
    const modal = document.getElementById('instant-buy-modal');
    const overlay = document.getElementById('overlay');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function toggleContactModal() {
    const modal = document.getElementById('contact-modal');
    const overlay = document.getElementById('overlay');
    
    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
    } else {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
    }
}

function switchContactTab(tab) {
    const tabs = ['chat', 'call', 'video'];
    tabs.forEach(t => {
        const tabBtn = document.getElementById(`tab-${t}`);
        const tabContent = document.getElementById(`contact-${t}`);
        
        if (t === tab) {
            tabBtn.classList.remove('bg-gray-200', 'text-gray-600');
            tabBtn.classList.add('bg-orange-500', 'text-white');
            tabContent.classList.remove('hidden');
            
            if (t === 'chat') {
                tabContent.classList.add('flex', 'flex-col');
            }
        } else {
            tabBtn.classList.remove('bg-orange-500', 'text-white');
            tabBtn.classList.add('bg-gray-200', 'text-gray-600');
            tabContent.classList.add('hidden');
            
            if (t === 'chat') {
                tabContent.classList.remove('flex', 'flex-col');
            }
        }
    });
}

function closeModal() {
    document.getElementById('product-modal').classList.add('hidden');
    document.getElementById('overlay').classList.add('hidden');
}

function closeAllOverlays() {
    document.getElementById('cart-sidebar').classList.add('translate-x-full');
    document.getElementById('product-modal').classList.add('hidden');
    document.getElementById('auth-modal').classList.add('hidden');
    document.getElementById('history-modal').classList.add('hidden');
    document.getElementById('wallet-modal').classList.add('hidden');
    document.getElementById('instant-buy-modal').classList.add('hidden');
    document.getElementById('contact-modal').classList.add('hidden');
    document.getElementById('vfv-modal').classList.add('hidden');
    document.getElementById('overlay').classList.add('hidden');
}

// ============ AUTH FUNCTIONS ============
function switchAuthMode() {
    const title = document.getElementById('auth-title');
    const switchText = document.getElementById('auth-switch-text');
    const switchLink = document.getElementById('auth-switch-link');
    const submitBtn = document.getElementById('auth-submit-btn');
    
    if (title.innerText === 'ĐĂNG NHẬP') {
        title.innerText = 'ĐĂNG KÝ';
        switchText.innerText = 'Đã có tài khoản?';
        switchLink.innerText = 'Đăng nhập';
        submitBtn.innerText = 'Đăng ký';
    } else {
        title.innerText = 'ĐĂNG NHẬP';
        switchText.innerText = 'Chưa có tài khoản?';
        switchLink.innerText = 'Đăng ký ngay';
        submitBtn.innerText = 'Đăng nhập';
    }
}

function handleAuthSubmit() {
    const username = document.getElementById('auth-user').value.trim();
    const password = document.getElementById('auth-pass').value.trim();
    const isLogin = document.getElementById('auth-title').innerText === 'ĐĂNG NHẬP';
    
    if (!username || !password) {
        alert('⚠️ Vui lòng điền đầy đủ thông tin!');
        return;
    }
    
    if (isLogin) {
        currentUser = username;
        vfpBalance = 10000;
        alert(`✅ Đăng nhập thành công!\n\nChào mừng ${username}! 🎉\n\nBạn nhận được 10,000 VFP khuyến mãi!`);
    } else {
        currentUser = username;
        vfpBalance = 11000;
        alert(`🎉 Đăng ký thành công!\n\nChào mừng ${username}!\n\n🎁 Bạn nhận được:\n• 10,000 VFP khuyến mãi\n• 1,000 VFP thưởng đăng ký mới`);
        
        vfpTransactions.push({
            type: 'deposit',
            amount: 11000,
            desc: 'Thưởng đăng ký mới',
            time: new Date().toLocaleString('vi-VN')
        });
    }
    
    toggleAuthModal();
    updateAuthUI();
    updateVFPDisplay();
}

function updateAuthUI() {
    const loginBtn = document.getElementById('login-btn');
    const userInfo = document.getElementById('user-info');
    const userDisplay = document.getElementById('user-display');
    
    if (currentUser) {
        loginBtn.classList.add('hidden');
        userInfo.classList.remove('hidden');
        userDisplay.innerText = currentUser;
        updateVFVUI();
    } else {
        loginBtn.classList.remove('hidden');
        userInfo.classList.add('hidden');
    }
}

function logout() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
        currentUser = null;
        cart = [];
        myVouchers = [];
        activeVoucher = null;
        purchaseHistory = [];
        vfpBalance = 0;
        vfpTransactions = [];
        isVFVMember = false;
        
        if (autoCollectInterval) {
            clearInterval(autoCollectInterval);
            autoCollectInterval = null;
        }
        
        updateAuthUI();
        renderCart();
        toggleUserDropdown();
        alert('👋 Đã đăng xuất!');
    }
}

function toggleUserDropdown() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('hidden');
}

// ============ VFP WALLET FUNCTIONS ============
function updateVFPDisplay() {
    document.getElementById('vfp-balance').innerText = formatMoney(vfpBalance) + ' VFP';
    
    const transContainer = document.getElementById('vfp-transactions');
    if (vfpTransactions.length === 0) {
        transContainer.innerHTML = '<div class="text-xs text-secondary text-center py-2">Chưa có giao dịch nào</div>';
    } else {
        transContainer.innerHTML = vfpTransactions.slice(0, 5).map(t => `
            <div class="flex items-center justify-between text-xs pb-2 border-b border-theme">
                <div>
                    <div class="font-bold text-primary">${t.desc}</div>
                    <div class="text-[10px] text-secondary">${t.time}</div>
                </div>
                <div class="font-bold ${t.type === 'deposit' ? 'text-green-600' : 'text-red-600'}">
                    ${t.type === 'deposit' ? '+' : '-'}${formatMoney(t.amount)}
                </div>
            </div>
        `).join('');
    }
}

function topUpWallet() {
    const amount = parseInt(document.getElementById('topup-amount').value);
    
    if (!amount || amount <= 0) {
        alert('⚠️ Vui lòng nhập số tiền hợp lệ!');
        return;
    }
    
    vfpBalance += amount;
    vfpTransactions.unshift({
        type: 'deposit',
        amount: amount,
        desc: 'Nạp tiền vào ví',
        time: new Date().toLocaleString('vi-VN')
    });
    
    updateVFPDisplay();
    document.getElementById('topup-amount').value = '';
    showNotification(`✅ Nạp ${formatMoney(amount)} VFP thành công!`, 'success');
}

function quickTopUp(amount) {
    document.getElementById('topup-amount').value = amount;
    topUpWallet();
}

// ============ HISTORY FUNCTIONS ============
function filterHistory(category) {
    const buttons = document.querySelectorAll('.history-filter-btn');
    buttons.forEach(btn => {
        if (btn.innerText === category || (category === 'All' && btn.innerText === 'Tất cả')) {
            btn.classList.remove('bg-gray-100', 'text-gray-600');
            btn.classList.add('bg-orange-600', 'text-white');
        } else {
            btn.classList.remove('bg-orange-600', 'text-white');
            btn.classList.add('bg-gray-100', 'text-gray-600');
        }
    });
    
    renderHistory(category);
}

function renderHistory(filterCategory = 'All') {
    const content = document.getElementById('history-content');
    
    if (purchaseHistory.length === 0) {
        content.innerHTML = '<div class="text-center py-12 text-secondary"><i class="fas fa-shopping-bag text-4xl mb-3 opacity-30"></i><div>Chưa có lịch sử mua hàng</div></div>';
        return;
    }
    
    let filtered = purchaseHistory;
    if (filterCategory !== 'All') {
        filtered = purchaseHistory.filter(order => 
            order.items.some(item => item.category === filterCategory)
        );
    }
    
    if (filtered.length === 0) {
        content.innerHTML = '<div class="text-center py-12 text-secondary"><i class="fas fa-search text-4xl mb-3 opacity-30"></i><div>Không có đơn hàng nào</div></div>';
        return;
    }
    
    content.innerHTML = filtered.map(order => `
        <div class="bg-secondary border border-theme rounded-xl p-4">
            <div class="flex justify-between items-start mb-3">
                <div>
                    <div class="text-xs text-secondary mb-1">${order.time}</div>
                    <div class="font-black text-gradient text-lg">${formatMoney(order.total)}</div>
                </div>
                <div class="text-right">
                    ${order.vfvMember ? '<div class="vip-badge px-2 py-1 rounded text-xs font-black text-gray-900 mb-1">👑 VIP</div>' : ''}
                    <div class="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold">
                        ${order.deliveryType === 'express' ? '⚡ Hỏa tốc' : '📦 Tiêu chuẩn'}
                    </div>
                </div>
            </div>
            <div class="space-y-2">
                ${order.items.map(item => `
                    <div class="flex gap-2 items-center">
                        <img src="${item.img}" class="w-12 h-12 object-cover rounded">
                        <div class="flex-1 min-w-0">
                            <div class="text-xs text-primary font-bold line-clamp-1">${item.name}</div>
                            <div class="text-xs text-secondary">SL: ${item.qty} • ${formatMoney(item.price)}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            ${order.voucher ? `<div class="mt-2 text-xs text-green-600"><i class="fas fa-ticket-alt mr-1"></i>Đã dùng: ${order.voucher}</div>` : ''}
        </div>
    `).join('');
}

// ============ SEARCH & FILTER ============
function searchProducts() {
    searchQuery = document.getElementById('search-input').value;
    currentPage = 1;
    renderProducts();
}

function filterByCategory(category) {
    activeCategory = category;
    currentPage = 1;
    
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        if (btn.innerText === category || (category === 'All' && btn.innerText === 'Tất cả')) {
            btn.classList.remove('bg-gray-200', 'text-gray-700');
            btn.classList.add('bg-orange-500', 'text-white');
        } else {
            btn.classList.remove('bg-orange-500', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        }
    });
    
    renderProducts();
}

function changePage(page) {
    currentPage = page;
    renderProducts();
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// ============ VOUCHER FUNCTIONS ============
function toggleVoucherPanel() {
    document.getElementById('wallet-panel').classList.toggle('hidden');
    renderWallet();
}

function renderWallet() {
    const panel = document.getElementById('wallet-panel');
    
    if (myVouchers.length === 0) {
        panel.innerHTML = '<p class="text-center text-[10px] text-secondary py-2">Bạn chưa có voucher nào trong ví</p>';
        return;
    }
    
    panel.innerHTML = myVouchers.map(v => `
        <div onclick="selectVoucher('${v.code}')" class="p-2 border border-theme rounded-xl cursor-pointer hover:bg-orange-50 transition ${activeVoucher?.code === v.code ? 'border-orange-500 bg-orange-50' : ''}">
            <div class="font-bold text-xs text-orange-600">${v.code}</div>
            <div class="text-[9px] text-secondary">${v.desc}</div>
        </div>
    `).join('');
}

function selectVoucher(code) {
    if (deliveryType === 'express') {
        alert('⚠️ Không thể sử dụng voucher cho giao hàng hỏa tốc!');
        return;
    }
    
    activeVoucher = myVouchers.find(x => x.code === code);
    document.getElementById('selected-voucher-code').innerText = `Đang dùng: ${code}`;
    document.getElementById('selected-voucher-code').classList.remove('hidden');
    document.getElementById('wallet-panel').classList.add('hidden');
    calculateTotal();
}

// ============ CHAT FUNCTIONS ============
let chatMessages = [];

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    
    if (!text) return;
    
    const time = new Date().toLocaleTimeString('vi-VN', {hour: '2-digit', minute: '2-digit'});
    
    chatMessages.push({from: 'user', text: text, time: time});
    input.value = '';
    renderChatMessages();
    
    setTimeout(() => {
        const responses = [
            'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ hỗ trợ bạn ngay.',
            'Tôi đã ghi nhận yêu cầu của bạn. Vui lòng đợi trong giây lát.',
            'Rất vui được hỗ trợ bạn! Bạn cần giúp gì thêm không?'
        ];
        const response = responses[Math.floor(Math.random() * responses.length)];
        chatMessages.push({from: 'support', text: response, time: time});
        renderChatMessages();
    }, 1000);
}

function handleChatKeyPress(e) {
    if (e.key === 'Enter') sendChatMessage();
}

function renderChatMessages() {
    const container = document.getElementById('chat-messages');
    
    if (chatMessages.length === 0) {
        container.innerHTML = '<div class="text-center text-xs text-secondary mb-4">Bắt đầu cuộc hội thoại</div>';
        return;
    }
    
    container.innerHTML = chatMessages.map(msg => {
        if (msg.from === 'user') {
            return `
                <div class="flex justify-end mb-3 chat-msg-out">
                    <div class="max-w-[75%]">
                        <div class="bg-orange-500 text-white px-4 py-2 rounded-2xl rounded-tr-sm">
                            <div class="text-sm">${msg.text}</div>
                        </div>
                        <div class="text-[10px] text-secondary text-right mt-1">${msg.time}</div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div class="flex justify-start mb-3 chat-msg-in">
                    <div class="max-w-[75%]">
                        <div class="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl rounded-tl-sm">
                            <div class="text-sm">${msg.text}</div>
                        </div>
                        <div class="text-[10px] text-secondary mt-1">${msg.time}</div>
                    </div>
                </div>
            `;
        }
    }).join('');
    
    container.scrollTop = container.scrollHeight;
}

function initiateCall() {
    alert('📞 Đang kết nối cuộc gọi đến VINFAT Store...\n\nSố điện thoại: 1900-xxxx\nThời gian làm việc: 8:00 - 22:00 hàng ngày');
}

function initiateVideoCall() {
    alert('📹 Tính năng Video Call đang được phát triển!\n\nVui lòng sử dụng Chat hoặc Gọi điện để liên hệ.');
}

function initiateCallFromModal() {
    closeModal();
    initiateCall();
}

// ============ PRODUCT DETAIL ============
function openProductDetail(id) {
    const p = productsData.find(x => x.id === id);
    window.currentViewId = id;
    
    document.getElementById('modal-img').src = p.img;
    document.getElementById('modal-name').innerText = p.name;
    document.getElementById('modal-price').innerText = formatMoney(p.price);
    document.getElementById('modal-desc').innerText = p.desc;
    document.getElementById('modal-rating').innerText = p.rating;
    document.getElementById('modal-sold').innerText = p.sold;
    document.getElementById('modal-location').innerText = p.loc;
    document.getElementById('modal-category').innerText = p.category;
    
    document.getElementById('product-modal').classList.remove('hidden');
    document.getElementById('overlay').classList.remove('hidden');
}

function addToCartFromModal() {
    addToCart(null, window.currentViewId);
    closeModal();
    toggleCart();
}

// ============ COUNTDOWN TIMER ============
let time = 60;
setInterval(() => {
    time--;
    if (time <= 0) {
        time = 60;
        generateNewVouchers();
    }
    document.getElementById('countdown').innerText = `00:${time.toString().padStart(2, '0')}`;
}, 1000);

// ============ INITIALIZATION ============
window.onload = () => {
    initTheme();
    updateAuthUI();
    renderProducts();
    generateNewVouchers();
};

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const userMenu = document.getElementById('user-menu');
    const dropdown = document.getElementById('user-dropdown');
    
    if (!userMenu.contains(event.target)) {
        dropdown.classList.add('hidden');
    }
});
