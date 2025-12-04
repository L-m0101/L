// 全局变量
let currentUser = null;
let items = [];
let trades = [];
let reviews = [];
let pointsRecords = [];
let redeemItems = [
    { id: 1, name: "校园文创笔记本", points: 50, image: "https://picsum.photos/seed/notebook/200/200.jpg" },
    { id: 2, name: "校园文创水杯", points: 80, image: "https://picsum.photos/seed/cup/200/200.jpg" },
    { id: 3, name: "校园文创帆布袋", points: 100, image: "https://picsum.photos/seed/bag/200/200.jpg" },
    { id: 4, name: "校园文创T恤", points: 120, image: "https://picsum.photos/seed/tshirt/200/200.jpg" },
    { id: 5, name: "校园文创U盘", points: 150, image: "https://picsum.photos/seed/usb/200/200.jpg" }
];

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 初始化数据
    initializeData();
    
    // 绑定事件
    bindEvents();
    
    // 检查登录状态
    checkLoginStatus();
    
    // 显示首页
    showPage('home');
});

// 初始化数据
function initializeData() {
    // 从localStorage获取数据，如果没有则创建模拟数据
    const savedUsers = localStorage.getItem('users');
    const savedItems = localStorage.getItem('items');
    const savedTrades = localStorage.getItem('trades');
    const savedReviews = localStorage.getItem('reviews');
    const savedPointsRecords = localStorage.getItem('pointsRecords');
    
    if (!savedUsers) {
        // 创建模拟用户数据
        const users = [
            {
                id: 1,
                phone: "13800138001",
                password: "123456",
                nickname: "张三",
                avatar: "https://picsum.photos/seed/user1/150/150.jpg",
                userType: "student",
                creditLevel: 4,
                points: 120,
                createdAt: new Date().toISOString()
            },
            {
                id: 2,
                phone: "13800138002",
                password: "123456",
                nickname: "李四",
                avatar: "https://picsum.photos/seed/user2/150/150.jpg",
                userType: "student",
                creditLevel: 3,
                points: 80,
                createdAt: new Date().toISOString()
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    if (!savedItems) {
        // 创建模拟物品数据
        const mockItems = [
            {
                id: 1,
                userId: 1,
                title: "高等数学教材",
                description: "2022年版，9成新，带笔记，适合大一学生",
                price: 25.50,
                category: "书籍",
                location: "图书馆",
                status: "在售",
                images: ["https://picsum.photos/seed/book1/400/300.jpg"],
                createdAt: new Date(Date.now() - 86400000).toISOString(), // 1天前
                updatedAt: new Date(Date.now() - 86400000).toISOString()
            },
            {
                id: 2,
                userId: 2,
                title: "无线蓝牙耳机",
                description: "小米品牌，音质清晰，续航时间长，8成新",
                price: 120.00,
                category: "电子产品",
                location: "宿舍1号楼",
                status: "在售",
                images: ["https://picsum.photos/seed/headphone/400/300.jpg"],
                createdAt: new Date(Date.now() - 172800000).toISOString(), // 2天前
                updatedAt: new Date(Date.now() - 172800000).toISOString()
            },
            {
                id: 3,
                userId: 1,
                title: "羽毛球拍",
                description: "尤尼克斯品牌，适合初学者，9成新",
                price: 80.00,
                category: "运动器材",
                location: "体育馆",
                status: "在售",
                images: ["https://picsum.photos/seed/badminton/400/300.jpg"],
                createdAt: new Date(Date.now() - 259200000).toISOString(), // 3天前
                updatedAt: new Date(Date.now() - 259200000).toISOString()
            }
        ];
        localStorage.setItem('items', JSON.stringify(mockItems));
    }
    
    if (!savedTrades) {
        localStorage.setItem('trades', JSON.stringify([]));
    }
    
    if (!savedReviews) {
        localStorage.setItem('reviews', JSON.stringify([]));
    }
    
    if (!savedPointsRecords) {
        localStorage.setItem('pointsRecords', JSON.stringify([]));
    }
    
    // 加载数据到内存
    loadData();
}

// 加载数据
function loadData() {
    items = JSON.parse(localStorage.getItem('items')) || [];
    trades = JSON.parse(localStorage.getItem('trades')) || [];
    reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    pointsRecords = JSON.parse(localStorage.getItem('pointsRecords')) || [];
}

// 保存数据
function saveData() {
    localStorage.setItem('items', JSON.stringify(items));
    localStorage.setItem('trades', JSON.stringify(trades));
    localStorage.setItem('reviews', JSON.stringify(reviews));
    localStorage.setItem('pointsRecords', JSON.stringify(pointsRecords));
}

// 绑定事件
function bindEvents() {
    // 登录表单
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        login();
    });
    
    // 注册表单
    document.getElementById('regForm').addEventListener('submit', function(e) {
        e.preventDefault();
        register();
    });
    
    // 发布物品表单
    document.getElementById('publishForm').addEventListener('submit', function(e) {
        e.preventDefault();
        publishItem();
    });
    
    // 编辑个人资料表单
    document.getElementById('editProfileForm').addEventListener('submit', function(e) {
        e.preventDefault();
        updateProfile();
    });
    
    // 交易表单
    document.getElementById('tradeForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitTrade();
    });
    
    // 评价表单
    document.getElementById('reviewForm').addEventListener('submit', function(e) {
        e.preventDefault();
        submitReview();
    });
    
    // 图片上传预览
    document.getElementById('itemImages').addEventListener('change', function(e) {
        previewImages(e.target.files, 'imagePreview');
    });
    
    document.getElementById('editAvatar').addEventListener('change', function(e) {
        previewImages(e.target.files, 'avatarPreview', 1);
    });
    
    // 星级评分
    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            setStarRating(rating);
        });
    });
    
    // 排序选项
    document.querySelectorAll('input[name="sortOption"]').forEach(option => {
        option.addEventListener('change', function() {
            sortItems(this.id);
        });
    });
}

// 检查登录状态
function checkLoginStatus() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateNavigation();
    } else {
        showPage('login');
    }
}

// 更新导航栏
function updateNavigation() {
    if (currentUser) {
        document.getElementById('navUsername').textContent = currentUser.nickname;
    } else {
        document.getElementById('navUsername').textContent = '未登录';
    }
}

// 显示页面
function showPage(pageId) {
    // 检查是否需要登录
    const protectedPages = ['home', 'items', 'publish', 'itemDetail', 'trades', 'profile', 'editProfile', 'points'];
    if (protectedPages.includes(pageId) && !currentUser) {
        showPage('login');
        showToast('请先登录', 'warning');
        return;
    }
    
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('d-none');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId + 'Page');
    if (targetPage) {
        targetPage.classList.remove('d-none');
    }
    
    // 更新导航栏活动状态
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // 加载页面数据
    switch (pageId) {
        case 'home':
            loadHomePage();
            break;
        case 'items':
            loadItemsPage();
            break;
        case 'publish':
            // 发布页面不需要额外加载
            break;
        case 'trades':
            loadTradesPage();
            break;
        case 'profile':
            loadProfilePage();
            break;
        case 'points':
            loadPointsPage();
            break;
    }
}

// 显示登录表单
function showLoginForm() {
    document.getElementById('loginForm').classList.remove('d-none');
    document.getElementById('registerForm').classList.add('d-none');
}

// 显示注册表单
function showRegisterForm() {
    document.getElementById('loginForm').classList.add('d-none');
    document.getElementById('registerForm').classList.remove('d-none');
}

// 登录
function login() {
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.phone === phone && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateNavigation();
        showPage('home');
        showToast('登录成功', 'success');
    } else {
        showToast('手机号或密码错误', 'danger');
    }
}

// 注册
function register() {
    const phone = document.getElementById('regPhone').value;
    const password = document.getElementById('regPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const nickname = document.getElementById('nickname').value;
    const userType = document.getElementById('userType').value;
    
    // 验证
    if (password !== confirmPassword) {
        showToast('两次输入的密码不一致', 'danger');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // 检查手机号是否已存在
    if (users.find(u => u.phone === phone)) {
        showToast('该手机号已被注册', 'danger');
        return;
    }
    
    // 创建新用户
    const newUser = {
        id: Date.now(),
        phone,
        password,
        nickname,
        userType,
        avatar: `https://picsum.photos/seed/${phone}/150/150.jpg`,
        creditLevel: 3, // 默认信用等级
        points: 0, // 初始积分
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // 自动登录
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateNavigation();
    showPage('home');
    showToast('注册成功', 'success');
}

// 退出登录
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateNavigation();
    showPage('login');
    showToast('已退出登录', 'info');
}

// 加载首页
function loadHomePage() {
    // 加载最新物品
    const latestItems = items
        .filter(item => item.status === '在售')
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);
    
    const container = document.getElementById('latestItems');
    container.innerHTML = '';
    
    if (latestItems.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <p>暂无物品</p>
                </div>
            </div>
        `;
        return;
    }
    
    latestItems.forEach(item => {
        const user = getUserById(item.userId);
        const itemCard = `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="card item-card">
                    <img src="${item.images[0] || 'https://picsum.photos/seed/item/400/300.jpg'}" class="card-img-top" alt="${item.title}">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text text-truncate">${item.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price">¥${item.price}</span>
                            <span class="category-tag">${item.category}</span>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="location"><i class="fas fa-map-marker-alt me-1"></i>${item.location}</span>
                            <small class="text-muted">${formatDate(item.createdAt)}</small>
                        </div>
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-sm btn-outline-primary w-100" onclick="showItemDetail(${item.id})">查看详情</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += itemCard;
    });
}

// 加载物品列表页面
function loadItemsPage() {
    renderItemsList(items.filter(item => item.status === '在售'));
}

// 渲染物品列表
function renderItemsList(itemsToRender) {
    const container = document.getElementById('itemsList');
    container.innerHTML = '';
    
    if (itemsToRender.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <p>没有找到符合条件的物品</p>
                </div>
            </div>
        `;
        return;
    }
    
    itemsToRender.forEach(item => {
        const user = getUserById(item.userId);
        const itemCard = `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card item-card">
                    <img src="${item.images[0] || 'https://picsum.photos/seed/item/400/300.jpg'}" class="card-img-top" alt="${item.title}">
                    <div class="card-body">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="card-text text-truncate">${item.description}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price">¥${item.price}</span>
                            <span class="category-tag">${item.category}</span>
                        </div>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="location"><i class="fas fa-map-marker-alt me-1"></i>${item.location}</span>
                            <small class="text-muted">${formatDate(item.createdAt)}</small>
                        </div>
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-sm btn-outline-primary w-100" onclick="showItemDetail(${item.id})">查看详情</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += itemCard;
    });
}

// 筛选物品
function filterItems() {
    const keyword = document.getElementById('searchKeyword').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const location = document.getElementById('locationFilter').value;
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    
    let filteredItems = items.filter(item => {
        if (item.status !== '在售') return false;
        
        if (keyword && !item.title.toLowerCase().includes(keyword) && !item.description.toLowerCase().includes(keyword)) {
            return false;
        }
        
        if (category && item.category !== category) {
            return false;
        }
        
        if (location && item.location !== location) {
            return false;
        }
        
        if (item.price < minPrice || item.price > maxPrice) {
            return false;
        }
        
        return true;
    });
    
    renderItemsList(filteredItems);
}

// 排序物品
function sortItems(sortOption) {
    let sortedItems = [...items.filter(item => item.status === '在售')];
    
    switch (sortOption) {
        case 'sortByTime':
            sortedItems.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            break;
        case 'sortByPrice':
            sortedItems.sort((a, b) => a.price - b.price);
            break;
        case 'sortByPopularity':
            // 模拟受欢迎程度，实际应用中可能基于浏览量、交易量等
            sortedItems.sort((a, b) => Math.random() - 0.5);
            break;
    }
    
    renderItemsList(sortedItems);
}

// 发布物品
function publishItem() {
    const title = document.getElementById('itemTitle').value;
    const category = document.getElementById('itemCategory').value;
    const price = parseFloat(document.getElementById('itemPrice').value);
    const location = document.getElementById('itemLocation').value;
    const description = document.getElementById('itemDescription').value;
    const imagesInput = document.getElementById('itemImages');
    
    // 模拟图片上传
    const images = [];
    if (imagesInput.files.length > 0) {
        for (let i = 0; i < Math.min(imagesInput.files.length, 5); i++) {
            images.push(`https://picsum.photos/seed/item${Date.now()}${i}/400/300.jpg`);
        }
    } else {
        images.push('https://picsum.photos/seed/default/400/300.jpg');
    }
    
    const newItem = {
        id: Date.now(),
        userId: currentUser.id,
        title,
        description,
        price,
        category,
        location,
        status: '在售',
        images,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    items.push(newItem);
    saveData();
    
    // 添加积分记录
    addPointsRecord(currentUser.id, 10, '发布物品', `发布物品: ${title}`);
    
    // 更新用户积分
    currentUser.points += 10;
    updateUser(currentUser);
    
    // 重置表单
    document.getElementById('publishForm').reset();
    document.getElementById('imagePreview').innerHTML = '';
    
    showToast('物品发布成功，获得10积分', 'success');
    showPage('items');
}

// 显示物品详情
function showItemDetail(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) {
        showToast('物品不存在', 'danger');
        return;
    }
    
    const seller = getUserById(item.userId);
    
    // 渲染物品详情
    const detailContent = document.getElementById('itemDetailContent');
    detailContent.innerHTML = `
        <div class="card">
            <div class="card-body">
                <h2 class="item-detail-title">${item.title}</h2>
                <div class="item-detail-meta mb-3">
                    <span class="category-tag">${item.category}</span>
                    <span class="meta-item"><i class="fas fa-eye me-1"></i>浏览 ${Math.floor(Math.random() * 100) + 10}</span>
                    <span class="meta-item"><i class="fas fa-heart me-1"></i>收藏 ${Math.floor(Math.random() * 20) + 1}</span>
                </div>
                <div class="item-detail-price">¥${item.price}</div>
                <div class="mb-3">
                    <h5>物品描述</h5>
                    <p>${item.description}</p>
                </div>
                <div class="mb-3">
                    <h5>物品图片</h5>
                    <div class="d-flex flex-wrap">
                        ${item.images.map(img => `<img src="${img}" class="item-detail-image me-2 mb-2" alt="物品图片">`).join('')}
                    </div>
                </div>
                <div class="mb-3">
                    <h5>交易信息</h5>
                    <div class="row">
                        <div class="col-md-6">
                            <p><strong>交易地点:</strong> ${item.location}</p>
                            <p><strong>发布时间:</strong> ${formatDate(item.createdAt)}</p>
                        </div>
                        <div class="col-md-6">
                            <p><strong>物品状态:</strong> ${item.status}</p>
                            <p><strong>更新时间:</strong> ${formatDate(item.updatedAt)}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 渲染卖家信息
    const sellerInfo = document.getElementById('sellerInfo');
    sellerInfo.innerHTML = `
        <div class="card-header">
            <h5 class="mb-0">卖家信息</h5>
        </div>
        <div class="card-body">
            <div class="user-info">
                <img src="${seller.avatar}" class="user-avatar" alt="头像">
                <div class="user-details">
                    <h5>${seller.nickname}</h5>
                    <p>${seller.userType === 'student' ? '学生' : '教职工'}</p>
                    <div class="credit-level">
                        ${generateStarRating(seller.creditLevel)}
                        <span>信用等级: ${seller.creditLevel}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // 渲染交易操作
    const tradeActions = document.getElementById('tradeActions');
    if (item.userId === currentUser.id) {
        // 自己的物品
        tradeActions.innerHTML = `
            <div class="card-header">
                <h5 class="mb-0">我的物品</h5>
            </div>
            <div class="card-body">
                <button class="btn btn-outline-secondary w-100 mb-2" onclick="editItem(${item.id})">编辑物品</button>
                <button class="btn btn-outline-danger w-100" onclick="removeItem(${item.id})">下架物品</button>
            </div>
        `;
    } else if (item.status === '在售') {
        // 他人的在售物品
        tradeActions.innerHTML = `
            <div class="card-header">
                <h5 class="mb-0">交易操作</h5>
            </div>
            <div class="card-body">
                <button class="btn btn-primary w-100" onclick="showTradeModal(${item.id})">申请交易</button>
            </div>
        `;
    } else {
        // 已售或下架
        tradeActions.innerHTML = `
            <div class="card-header">
                <h5 class="mb-0">交易状态</h5>
            </div>
            <div class="card-body">
                <p class="text-center">物品已${item.status === '已售' ? '售出' : '下架'}</p>
            </div>
        `;
    }
    
    showPage('itemDetail');
}

// 显示交易模态框
function showTradeModal(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    
    // 设置默认交易时间为明天
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(14, 0, 0, 0);
    
    document.getElementById('tradeTime').value = tomorrow.toISOString().slice(0, 16);
    
    // 保存当前物品ID到表单
    document.getElementById('tradeForm').setAttribute('data-item-id', itemId);
    
    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('tradeModal'));
    modal.show();
}

// 提交交易申请
function submitTrade() {
    const itemId = parseInt(document.getElementById('tradeForm').getAttribute('data-item-id'));
    const item = items.find(i => i.id === itemId);
    
    if (!item) {
        showToast('物品不存在', 'danger');
        return;
    }
    
    const tradePoint = document.getElementById('tradePoint').value;
    const tradeTime = document.getElementById('tradeTime').value;
    const message = document.getElementById('tradeMessage').value;
    
    // 创建交易
    const newTrade = {
        id: Date.now(),
        itemId: item.id,
        buyerId: currentUser.id,
        sellerId: item.userId,
        tradePoint,
        tradeTime: new Date(tradeTime).toISOString(),
        message,
        status: '申请中',
        createdAt: new Date().toISOString()
    };
    
    trades.push(newTrade);
    saveData();
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('tradeModal'));
    modal.hide();
    
    // 重置表单
    document.getElementById('tradeForm').reset();
    
    showToast('交易申请已发送', 'success');
}

// 加载交易页面
function loadTradesPage() {
    // 加载购买列表
    const buyingTrades = trades.filter(trade => trade.buyerId === currentUser.id);
    const buyingList = document.getElementById('buyingList');
    
    if (buyingTrades.length === 0) {
        buyingList.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <p>暂无购买记录</p>
                </div>
            </div>
        `;
    } else {
        buyingList.innerHTML = '';
        buyingTrades.forEach(trade => {
            const item = items.find(i => i.id === trade.itemId);
            const seller = getUserById(trade.sellerId);
            
            const tradeCard = `
                <div class="col-md-6 mb-3">
                    <div class="card trade-card">
                        <div class="card-body">
                            <div class="d-flex">
                                <img src="${item.images[0] || 'https://picsum.photos/seed/item/100/100.jpg'}" class="rounded me-3" width="80" height="80" alt="${item.title}">
                                <div class="flex-grow-1">
                                    <h5>${item.title}</h5>
                                    <p class="mb-1">卖家: ${seller.nickname}</p>
                                    <p class="mb-1">交易地点: ${trade.tradePoint}</p>
                                    <p class="mb-1">交易时间: ${formatDateTime(trade.tradeTime)}</p>
                                    <div class="d-flex justify-content-between align-items-center">
                                        <span class="trade-status ${getStatusClass(trade.status)}">${trade.status}</span>
                                        <div>
                                            ${getTradeActionButtons(trade, 'buyer')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            buyingList.innerHTML += tradeCard;
        });
    }
    
    // 加载出售列表
    const sellingTrades = trades.filter(trade => trade.sellerId === currentUser.id);
    const sellingList = document.getElementById('sellingList');
    
    if (sellingTrades.length === 0) {
        sellingList.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-tag"></i>
                    <p>暂无出售记录</p>
                </div>
            </div>
        `;
    } else {
        sellingList.innerHTML = '';
        sellingTrades.forEach(trade => {
            const item = items.find(i => i.id === trade.itemId);
            const buyer = getUserById(trade.buyerId);
            
            const tradeCard = `
                <div class="col-md-6 mb-3">
                    <div class="card trade-card">
                        <div class="card-body">
                            <div class="d-flex">
                                <img src="${item.images[0] || 'https://picsum.photos/seed/item/100/100.jpg'}" class="rounded me-3" width="80" height="80" alt="${item.title}">
                                <div class="flex-grow-1">
                                    <h5>${item.title}</h5>
                                    <p class="mb-1">买家: ${buyer.nickname}</p>
                                    <p class="mb-1">交易地点: ${trade.tradePoint}</p>
                                    <p class="mb-1">交易时间: ${formatDateTime(trade.tradeTime)}</p>
                                    <div class="d-flex justify-content-between align-items-center">
                                        <span class="trade-status ${getStatusClass(trade.status)}">${trade.status}</span>
                                        <div>
                                            ${getTradeActionButtons(trade, 'seller')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            sellingList.innerHTML += tradeCard;
        });
    }
}

// 获取交易状态样式类
function getStatusClass(status) {
    switch (status) {
        case '申请中': return 'status-pending';
        case '已确认': return 'status-confirmed';
        case '已完成': return 'status-completed';
        case '已取消': return 'status-cancelled';
        default: return '';
    }
}

// 获取交易操作按钮
function getTradeActionButtons(trade, userType) {
    let buttons = '';
    
    if (trade.status === '申请中' && userType === 'seller') {
        buttons = `
            <button class="btn btn-sm btn-success me-1" onclick="confirmTrade(${trade.id})">确认</button>
            <button class="btn btn-sm btn-danger" onclick="cancelTrade(${trade.id})">拒绝</button>
        `;
    } else if (trade.status === '已确认') {
        buttons = `<button class="btn btn-sm btn-primary" onclick="completeTrade(${trade.id})">完成交易</button>`;
    } else if (trade.status === '已完成') {
        // 检查是否已经评价
        const hasReviewed = reviews.some(r => 
            r.userId === currentUser.id && 
            r.tradeId === trade.id
        );
        
        if (!hasReviewed) {
            buttons = `<button class="btn btn-sm btn-warning" onclick="showReviewModal(${trade.id}, ${trade.sellerId === currentUser.id ? trade.buyerId : trade.sellerId})">评价</button>`;
        } else {
            buttons = `<span class="text-muted">已评价</span>`;
        }
    }
    
    return buttons;
}

// 确认交易
function confirmTrade(tradeId) {
    const trade = trades.find(t => t.id === tradeId);
    if (trade) {
        trade.status = '已确认';
        saveData();
        loadTradesPage();
        showToast('交易已确认', 'success');
    }
}

// 取消交易
function cancelTrade(tradeId) {
    const trade = trades.find(t => t.id === tradeId);
    if (trade) {
        trade.status = '已取消';
        saveData();
        loadTradesPage();
        showToast('交易已取消', 'info');
    }
}

// 完成交易
function completeTrade(tradeId) {
    const trade = trades.find(t => t.id === tradeId);
    if (trade) {
        trade.status = '已完成';
        
        // 更新物品状态
        const item = items.find(i => i.id === trade.itemId);
        if (item) {
            item.status = '已售';
        }
        
        // 添加积分记录
        addPointsRecord(trade.buyerId, 5, '完成交易', `购买物品: ${item.title}`);
        addPointsRecord(trade.sellerId, 5, '完成交易', `出售物品: ${item.title}`);
        
        // 更新用户积分
        const buyer = getUserById(trade.buyerId);
        const seller = getUserById(trade.sellerId);
        
        if (buyer) {
            buyer.points += 5;
            updateUser(buyer);
        }
        
        if (seller) {
            seller.points += 5;
            updateUser(seller);
        }
        
        saveData();
        loadTradesPage();
        showToast('交易已完成，获得5积分', 'success');
    }
}

// 显示评价模态框
function showReviewModal(tradeId, targetUserId) {
    // 保存交易ID和目标用户ID到表单
    document.getElementById('reviewForm').setAttribute('data-trade-id', tradeId);
    document.getElementById('reviewForm').setAttribute('data-target-user-id', targetUserId);
    
    // 重置星级评分
    setStarRating(0);
    
    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('reviewModal'));
    modal.show();
}

// 设置星级评分
function setStarRating(rating) {
    document.querySelectorAll('.star').forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas', 'active');
        } else {
            star.classList.remove('fas', 'active');
            star.classList.add('far');
        }
    });
    
    // 保存评分到表单
    document.getElementById('reviewForm').setAttribute('data-rating', rating);
}

// 提交评价
function submitReview() {
    const tradeId = parseInt(document.getElementById('reviewForm').getAttribute('data-trade-id'));
    const targetUserId = parseInt(document.getElementById('reviewForm').getAttribute('data-target-user-id'));
    const rating = parseInt(document.getElementById('reviewForm').getAttribute('data-rating'));
    const comment = document.getElementById('reviewComment').value;
    
    if (rating === 0) {
        showToast('请选择评分', 'warning');
        return;
    }
    
    // 创建评价
    const newReview = {
        id: Date.now(),
        userId: currentUser.id,
        targetUserId,
        tradeId,
        score: rating,
        comment,
        createdAt: new Date().toISOString()
    };
    
    reviews.push(newReview);
    
    // 更新目标用户信用等级
    updateUserCreditLevel(targetUserId);
    
    // 添加积分记录
    addPointsRecord(currentUser.id, 1, '评价他人', `评价用户: ${getUserById(targetUserId).nickname}`);
    
    // 更新当前用户积分
    currentUser.points += 1;
    updateUser(currentUser);
    
    saveData();
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('reviewModal'));
    modal.hide();
    
    // 重置表单
    document.getElementById('reviewForm').reset();
    setStarRating(0);
    
    showToast('评价提交成功，获得1积分', 'success');
    loadTradesPage();
}

// 更新用户信用等级
function updateUserCreditLevel(userId) {
    const userReviews = reviews.filter(r => r.targetUserId === userId);
    
    if (userReviews.length === 0) return;
    
    const totalScore = userReviews.reduce((sum, review) => sum + review.score, 0);
    const avgScore = totalScore / userReviews.length;
    const creditLevel = Math.max(1, Math.min(5, Math.round(avgScore)));
    
    const user = getUserById(userId);
    if (user) {
        user.creditLevel = creditLevel;
        updateUser(user);
    }
}

// 加载个人中心页面
function loadProfilePage() {
    // 显示用户信息
    document.getElementById('profileAvatar').src = currentUser.avatar;
    document.getElementById('profileNickname').textContent = currentUser.nickname;
    document.getElementById('profilePhone').textContent = currentUser.phone;
    document.getElementById('profileCreditLevel').textContent = currentUser.creditLevel;
    
    // 显示用户统计
    const publishedItems = items.filter(item => item.userId === currentUser.id).length;
    const completedTrades = trades.filter(trade => 
        (trade.buyerId === currentUser.id || trade.sellerId === currentUser.id) && 
        trade.status === '已完成'
    ).length;
    const receivedReviews = reviews.filter(review => review.targetUserId === currentUser.id).length;
    
    document.getElementById('publishedItemsCount').textContent = publishedItems;
    document.getElementById('completedTradesCount').textContent = completedTrades;
    document.getElementById('receivedReviewsCount').textContent = receivedReviews;
    document.getElementById('userPoints').textContent = currentUser.points;
    
    // 显示最近评价
    const recentReviews = reviews
        .filter(review => review.targetUserId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);
    
    const recentReviewsContainer = document.getElementById('recentReviews');
    
    if (recentReviews.length === 0) {
        recentReviewsContainer.innerHTML = '<p class="text-muted">暂无评价</p>';
    } else {
        recentReviewsContainer.innerHTML = '';
        recentReviews.forEach(review => {
            const reviewer = getUserById(review.userId);
            const reviewCard = `
                <div class="review-card">
                    <div class="review-header">
                        <div>
                            <strong>${reviewer.nickname}</strong>
                            <div class="review-rating">
                                ${generateStarRating(review.score)}
                            </div>
                        </div>
                        <small class="text-muted">${formatDate(review.createdAt)}</small>
                    </div>
                    <p>${review.comment || '无评价内容'}</p>
                </div>
            `;
            recentReviewsContainer.innerHTML += reviewCard;
        });
    }
}

// 显示编辑个人资料页面
function showEditProfile() {
    // 填充当前用户信息
    document.getElementById('editNickname').value = currentUser.nickname;
    document.getElementById('editPhone').value = currentUser.phone;
    
    showPage('editProfile');
}

// 更新个人资料
function updateProfile() {
    const nickname = document.getElementById('editNickname').value;
    const phone = document.getElementById('editPhone').value;
    const avatarInput = document.getElementById('editAvatar');
    
    // 更新用户信息
    currentUser.nickname = nickname;
    currentUser.phone = phone;
    
    // 如果有新头像，更新头像
    if (avatarInput.files.length > 0) {
        currentUser.avatar = `https://picsum.photos/seed/${phone}${Date.now()}/150/150.jpg`;
    }
    
    updateUser(currentUser);
    updateNavigation();
    
    showToast('个人资料更新成功', 'success');
    showPage('profile');
}

// 加载积分页面
function loadPointsPage() {
    // 显示总积分
    document.getElementById('totalPoints').textContent = currentUser.points;
    
    // 显示积分记录
    const userPointsRecords = pointsRecords
        .filter(record => record.userId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    
    const pointsRecordsContainer = document.getElementById('pointsRecords');
    
    if (userPointsRecords.length === 0) {
        pointsRecordsContainer.innerHTML = '<p class="text-muted">暂无积分记录</p>';
    } else {
        pointsRecordsContainer.innerHTML = '';
        userPointsRecords.forEach(record => {
            const recordElement = `
                <div class="points-record">
                    <div>
                        <div>${record.description}</div>
                        <small class="text-muted">${formatDate(record.createdAt)}</small>
                    </div>
                    <div class="${record.points > 0 ? 'points-positive' : 'points-negative'}">
                        ${record.points > 0 ? '+' : ''}${record.points}
                    </div>
                </div>
            `;
            pointsRecordsContainer.innerHTML += recordElement;
        });
    }
}

// 显示兑换礼品模态框
function showRedeemModal() {
    // 渲染兑换物品
    const redeemItemsContainer = document.getElementById('redeemItems');
    redeemItemsContainer.innerHTML = '';
    
    redeemItems.forEach(item => {
        const itemCard = `
            <div class="col-md-6 mb-3">
                <div class="card">
                    <img src="${item.image}" class="card-img-top" alt="${item.name}">
                    <div class="card-body">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="card-text">所需积分: <span class="text-danger fw-bold">${item.points}</span></p>
                        <button class="btn btn-primary w-100" onclick="redeemItem(${item.id}, '${item.name}', ${item.points})" 
                                ${currentUser.points < item.points ? 'disabled' : ''}>
                            ${currentUser.points < item.points ? '积分不足' : '兑换'}
                        </button>
                    </div>
                </div>
            </div>
        `;
        redeemItemsContainer.innerHTML += itemCard;
    });
    
    // 显示模态框
    const modal = new bootstrap.Modal(document.getElementById('redeemModal'));
    modal.show();
}

// 兑换物品
function redeemItem(itemId, itemName, points) {
    if (currentUser.points < points) {
        showToast('积分不足', 'warning');
        return;
    }
    
    // 扣除积分
    currentUser.points -= points;
    updateUser(currentUser);
    
    // 添加积分记录
    addPointsRecord(currentUser.id, -points, '兑换礼品', `兑换礼品: ${itemName}`);
    
    // 生成兑换码
    const redeemCode = 'REDEEM' + Date.now().toString().slice(-8);
    
    // 关闭模态框
    const modal = bootstrap.Modal.getInstance(document.getElementById('redeemModal'));
    modal.hide();
    
    showToast(`兑换成功！兑换码: ${redeemCode}`, 'success');
    loadPointsPage();
}

// 添加积分记录
function addPointsRecord(userId, points, type, description) {
    const newRecord = {
        id: Date.now(),
        userId,
        points,
        type,
        description,
        createdAt: new Date().toISOString()
    };
    
    pointsRecords.push(newRecord);
}

// 工具函数：获取用户
function getUserById(userId) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    return users.find(u => u.id === userId);
}

// 工具函数：更新用户
function updateUser(user) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.id === user.id);
    
    if (index !== -1) {
        users[index] = user;
        localStorage.setItem('users', JSON.stringify(users));
        
        // 如果更新的是当前用户，也更新localStorage中的currentUser
        if (currentUser && currentUser.id === user.id) {
            currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
        }
    }
}

// 工具函数：生成星级评分HTML
function generateStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star text-warning"></i>';
        } else {
            stars += '<i class="far fa-star text-warning"></i>';
        }
    }
    return stars;
}

// 工具函数：格式化日期
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return '今天';
    } else if (diffDays === 1) {
        return '昨天';
    } else if (diffDays < 7) {
        return `${diffDays}天前`;
    } else {
        return date.toLocaleDateString('zh-CN');
    }
}

// 工具函数：格式化日期时间
function formatDateTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN');
}

// 工具函数：预览图片
function previewImages(files, containerId, maxFiles = 5) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    if (files.length === 0) return;
    
    const filesToPreview = Math.min(files.length, maxFiles);
    
    for (let i = 0; i < filesToPreview; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'image-preview';
            container.appendChild(img);
        };
        
        reader.readAsDataURL(file);
    }
}

// 工具函数：显示提示消息
function showToast(message, type = 'info') {
    const toastElement = document.getElementById('toast');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');
    
    // 设置标题和消息
    switch (type) {
        case 'success':
            toastTitle.textContent = '成功';
            break;
        case 'danger':
            toastTitle.textContent = '错误';
            break;
        case 'warning':
            toastTitle.textContent = '警告';
            break;
        default:
            toastTitle.textContent = '提示';
    }
    
    toastMessage.textContent = message;
    
    // 设置样式
    toastElement.className = 'toast';
    toastElement.classList.add(`bg-${type === 'danger' ? 'danger' : type === 'warning' ? 'warning' : type === 'success' ? 'success' : 'primary'}`);
    toastElement.classList.add('text-white');
    
    // 显示提示
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
}

// 编辑物品
function editItem(itemId) {
    // 这里可以实现编辑物品功能
    showToast('编辑功能开发中', 'info');
}

// 下架物品
function removeItem(itemId) {
    if (confirm('确定要下架此物品吗？')) {
        const item = items.find(i => i.id === itemId);
        if (item) {
            item.status = '下架';
            saveData();
            showToast('物品已下架', 'success');
            showItemDetail(itemId);
        }
    }
}