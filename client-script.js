// بيانات المسؤول
const adminUsername = 'alaasalman';
const adminPassword = '1994';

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
                    <button class="action-btn edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProduct(${product.id})">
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
        'drinks': 'مشروبات'
    };
    return categoryMap[category] || category;
}

// إضافة منتج جديد
document.getElementById('addProductForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        price: parseFloat(document.getElementById('productPrice').value),
        category: document.getElementById('productCategory').value,
        stock: parseInt(document.getElementById('productStock').value),
        status: "active"
    };
    
    products.push(newProduct);
    localStorage.setItem('adminProducts', JSON.stringify(products));
    
    alert('تم إضافة المنتج بنجاح');
    showSection('products');
    loadProductsTable();
    loadDashboard();
    
    this.reset();
});

// تحرير منتج
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const newName = prompt('أدخل الاسم الجديد:', product.name);
    if (newName) {
        product.name = newName;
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

// البحث في المنتجات
document.getElementById('productSearch').addEventListener('input', function() {
    loadProductsTable();
});

// حفظ الإعدادات
document.getElementById('settingsForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('تم حفظ الإعدادات بنجاح');
});

// أنماط إضافية
const style = document.createElement('style');
style.textContent = `
    .stock-badge {
        padding: 4px 10px;
        border-radius: 15px;
        font-size: 0.85rem;
        font-weight: 500;
    }
    
    .stock-badge.low {
        background: #f8d7da;
        color: #721c24;
    }
    
    .stock-badge.good {
        background: #d4edda;
        color: #155724;
    }
    
    .action-buttons {
        display: flex;
        gap: 8px;
    }
    
    .action-btn {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .action-btn.edit {
        background: #3498db;
        color: white;
    }
    
    .action-btn.delete {
        background: #e74c3c;
        color: white;
    }
`;
document.head.appendChild(style);