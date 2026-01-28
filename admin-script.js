// بيانات التخزين
let products = JSON.parse(localStorage.getItem('adminProducts')) || [];
let orders = JSON.parse(localStorage.getItem('adminOrders')) || [];

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // عرض اسم المسؤول
    const adminName = localStorage.getItem('adminName') || 'علاء سلمان';
    document.getElementById('adminName').textContent = adminName;
    document.getElementById('adminDisplayName').textContent = adminName;
    
    // تحميل البيانات
    if (products.length === 0) {
        loadSampleProducts();
    }
    
    loadDashboard();
    loadProductsTable();
    
    // إضافة الأحداث
    document.getElementById('addProductForm').addEventListener('submit', addNewProduct);
    document.getElementById('productSearch').addEventListener('input', loadProductsTable);
    document.getElementById('settingsForm').addEventListener('submit', saveSettings);
});

// تسجيل الخروج
function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminName');
        window.location.href = 'admin-login.html';
    }
}

// تبديل الأقسام
function showSection(sectionId) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // إزالة النشاط من جميع روابط القائمة
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId).classList.add('active');
    
    // تفعيل رابط القائمة
    document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
}

// تحميل لوحة التحكم
function loadDashboard() {
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const totalCustomers = [...new Set(orders.map(order => order.customerPhone))].length;
    
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('productsCount').textContent = totalProducts;
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('ordersCount').textContent = totalOrders;
    document.getElementById('totalSales').textContent = `$${totalSales.toFixed(2)}`;
    document.getElementById('totalCustomers').textContent = totalCustomers;
}

// تحميل بيانات المنتجات
function loadSampleProducts() {
    products = [
        {
            id: 1,
            name: "أرز بسمتي",
            description: "أرز بسمتي هندي عالي الجودة، 25 كغ",
            price: 25.00,
            category: "groceries",
            stock: 50,
            status: "active"
        },
        {
            id: 2,
            name: "سكر أبيض",
            description: "سكر مكرر عالي الجودة، 50 كغ",
            price: 35.00,
            category: "groceries",
            stock: 30,
            status: "active"
        },
        {
            id: 3,
            name: "زيت دوار الشمس",
            description: "زيت دوار الشمس نقي، 16 لتر",
            price: 42.00,
            category: "groceries",
            stock: 25,
            status: "active"
        },
        {
            id: 4,
            name: "طحين أبيض",
            description: "طحين قمح لجميع الاستخدامات، 50 كغ",
            price: 28.00,
            category: "groceries",
            stock: 40,
            status: "active"
        },
        {
            id: 5,
            name: "معكرونة",
            description: "معكرونة إيطالية، 20 كغ",
            price: 18.00,
            category: "groceries",
            stock: 60,
            status: "active"
        },
        {
            id: 6,
            name: "فاصوليا معلبة",
            description: "فاصوليا حمراء معبأة، 24 علبة",
            price: 15.00,
            category: "canned",
            stock: 100,
            status: "active"
        },
        {
            id: 7,
            name: "بهارات مشكلة",
            description: "خلطة بهارات سورية أصلية، 5 كغ",
            price: 45.00,
            category: "spices",
            stock: 20,
            status: "active"
        },
        {
            id: 8,
            name: "شاي سيلاني",
            description: "شاي أسود عالي الجودة، 10 كغ",
            price: 55.00,
            category: "drinks",
            stock: 15,
            status: "active"
        },
        {
            id: 9,
            name: "قهوة تركية",
            description: "قهوة تركية محمصة، 5 كغ",
            price: 65.00,
            category: "drinks",
            stock: 18,
            status: "active"
        },
        {
            id: 10,
            name: "منظف أرضيات",
            description: "منظف أرضيات معطر، 5 لتر",
            price: 12.00,
            category: "cleaning",
            stock: 80,
            status: "active"
        },
        {
            id: 11,
            name: "عدس أصفر",
            description: "عدس أصفر مصري، 25 كغ",
            price: 32.00,
            category: "groceries",
            stock: 35,
            status: "active"
        },
        {
            id: 12,
            name: "حمص حب",
            description: "حمص سوري طازج، 25 كغ",
            price: 38.00,
            category: "groceries",
            stock: 28,
            status: "active"
        }
    ];
    localStorage.setItem('adminProducts', JSON.stringify(products));
}

// تحميل جدول المنتجات
function loadProductsTable() {
    const tableBody = document.getElementById('productsTable');
    const searchTerm = document.getElementById('productSearch')?.value.toLowerCase() || '';
    
    let filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(searchTerm) ||
               product.description.toLowerCase().includes(searchTerm);
    });
    
    tableBody.innerHTML = '';
    
    if (filteredProducts.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="no-data">لا توجد منتجات</td>
            </tr>
        `;
        return;
    }
    
    filteredProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>
                <div class="product-info">
                    <strong>${product.name}</strong>
                    <small>${product.description}</small>
                </div>
            </td>
            <td>${getCategoryText(product.category)}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td>
                <span class="stock-badge ${product.stock < 10 ? 'low' : 'good'}">
                    ${product.stock}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn-small edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn-small delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// الحصول على نص الفئة
function getCategoryText(category) {
    const categoryMap = {
        'groceries': 'مواد غذائية',
        'canned': 'معلبات',
        'spices': 'بهارات',
        'drinks': 'مشروبات',
        'cleaning': 'مواد تنظيف'
    };
    return categoryMap[category] || category;
}

// إضافة منتج جديد
function addNewProduct(e) {
    e.preventDefault();
    
    const form = e.target;
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        stock: parseInt(document.getElementById('productStock').value),
        status: "active"
    };
    
    if (!newProduct.name || !newProduct.category || newProduct.price <= 0 || newProduct.stock < 0) {
        alert('يرجى ملء جميع الحقول المطلوبة بشكل صحيح');
        return;
    }
    
    products.push(newProduct);
    localStorage.setItem('adminProducts', JSON.stringify(products));
    
    alert('تم إضافة المنتج بنجاح');
    showSection('products');
    loadProductsTable();
    loadDashboard();
    
    form.reset();
}

// تحرير منتج
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const newName = prompt('أدخل الاسم الجديد:', product.name);
    if (newName && newName.trim() !== '') {
        product.name = newName.trim();
        localStorage.setItem('adminProducts', JSON.stringify(products));
        loadProductsTable();
        alert('تم تحديث المنتج');
    }
}

// حذف منتج
function deleteProduct(productId) {
    if (!confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    products = products.filter(p => p.id !== productId);
    localStorage.setItem('adminProducts', JSON.stringify(products));
    
    loadProductsTable();
    loadDashboard();
    alert('تم حذف المنتج بنجاح');
}

// حفظ الإعدادات
function saveSettings(e) {
    e.preventDefault();
    alert('تم حفظ الإعدادات بنجاح');
}

// تحميل الطلبات
function loadOrders() {
    // في نظام حقيقي، هنا نربط مع قاعدة بيانات
    orders = [
        {
            id: 1001,
            customerName: "محمد أحمد",
            customerPhone: "0933112233",
            items: [
                { productId: 1, quantity: 2 },
                { productId: 3, quantity: 1 }
            ],
            total: 92.00,
            status: "pending",
            date: new Date().toISOString().split('T')[0]
        },
        {
            id: 1002,
            customerName: "علي حسن",
            customerPhone: "0944556677",
            items: [
                { productId: 2, quantity: 1 },
                { productId: 5, quantity: 3 }
            ],
            total: 89.00,
            status: "processing",
            date: new Date().toISOString().split('T')[0]
        }
    ];
    localStorage.setItem('adminOrders', JSON.stringify(orders));
    
    // تحديث العرض
    const tableBody = document.getElementById('ordersTable');
    tableBody.innerHTML = '';
    
    if (orders.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="no-data">لا توجد طلبات حالياً</td>
            </tr>
        `;
        return;
    }
    
    orders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customerName}</td>
            <td>$${order.total.toFixed(2)}</td>
            <td><span class="status-badge">${getOrderStatusText(order.status)}</span></td>
            <td>${order.date}</td>
            <td>
                <button class="action-btn-small edit" onclick="viewOrder(${order.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

function getOrderStatusText(status) {
    const statusMap = {
        'pending': 'قيد الانتظار',
        'processing': 'قيد المعالجة',
        'shipped': 'تم الشحن',
        'delivered': 'تم التسليم'
    };
    return statusMap[status] || status;
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    let message = `تفاصيل الطلب #${order.id}\n`;
    message += `العميل: ${order.customerName}\n`;
    message += `الهاتف: ${order.customerPhone}\n`;
    message += `المجموع: $${order.total.toFixed(2)}\n`;
    message += `الحالة: ${getOrderStatusText(order.status)}\n`;
    message += `التاريخ: ${order.date}\n\n`;
    message += `المنتجات:\n`;
    
    order.items.forEach(item => {
        const product = products.find(p => p.id === item.productId) || { name: 'منتج محذوف' };
        message += `• ${product.name} × ${item.quantity}\n`;
    });
    
    alert(message);
}