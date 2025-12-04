# 校内回收站 - 校园二手物品交易平台

## 项目简介

校内回收站是一个基于HTML、CSS和JavaScript开发的校园二手物品交易平台，旨在为校园内的学生和教职工提供一个安全、便捷的二手物品交易环境。系统集成了用户管理、物品管理、交易管理、信用评价和环保积分五大核心功能模块。

## 功能特点

### 用户管理
- 微信授权登录模拟（手机号注册登录）
- 个人信息管理
- 用户类型区分（学生/教职工）

### 物品管理
- 物品发布（支持图片上传）
- 物品浏览与搜索
- 多条件筛选（类别、地点、价格范围）
- 多种排序方式（时间、价格、热度）

### 交易管理
- 交易申请与确认
- 安全交易点设置
- 交易状态跟踪
- 交易历史记录

### 信用评价
- 双向评价系统
- 信用等级计算（1-5星）
- 评价历史查看

### 环保积分
- 积分获取机制（发布物品、完成交易、评价他人）
- 积分兑换礼品
- 积分记录查询

## 技术实现

### 前端技术
- HTML5：语义化标签，响应式布局
- CSS3：Flexbox布局，动画效果
- JavaScript ES6+：模块化开发，事件处理
- Bootstrap 5：UI组件库，响应式设计
- Font Awesome：图标库

### 数据存储
- localStorage：本地数据持久化
- JSON：数据格式
- 模拟数据：初始展示数据

### 系统架构
- 前端集成后端功能：所有业务逻辑在前端实现
- 组件化设计：模块化代码结构
- 事件驱动：用户交互响应

## 使用说明

### 系统要求
- 现代浏览器（Chrome、Firefox、Safari、Edge）
- JavaScript必须启用

### 快速开始
1. 下载项目文件到本地
2. 使用浏览器打开index.html文件
3. 注册账号或使用测试账号登录
   - 测试账号1：13800138001 / 123456
   - 测试账号2：13800138002 / 123456

### 操作指南
1. **登录/注册**：首次使用需注册账号，填写手机号、密码、昵称等信息
2. **浏览物品**：在首页或物品页面浏览所有在售物品
3. **发布物品**：点击"发布物品"按钮，填写物品信息并上传图片
4. **搜索物品**：使用搜索框或筛选条件查找特定物品
5. **申请交易**：在物品详情页点击"申请交易"，选择交易时间和地点
6. **确认交易**：卖家确认交易申请，双方按约定时间地点交易
7. **完成交易**：交易完成后，双方可以互相评价
8. **积分兑换**：在积分页面查看积分记录并兑换礼品

## 项目结构

```
校内回收站/
├── index.html          # 主页面
├── css/
│   └── style.css       # 样式文件
├── js/
│   └── app.js          # 应用逻辑
└── README.md           # 项目说明
```

## 核心功能实现

### 用户认证
```javascript
// 登录验证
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
```

### 物品发布
```javascript
// 发布物品
function publishItem() {
    const title = document.getElementById('itemTitle').value;
    const category = document.getElementById('itemCategory').value;
    const price = parseFloat(document.getElementById('itemPrice').value);
    // ...其他字段
    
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
    
    showToast('物品发布成功，获得10积分', 'success');
    showPage('items');
}
```

### 交易流程
```javascript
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
        
        saveData();
        loadTradesPage();
        showToast('交易已完成，获得5积分', 'success');
    }
}
```

### 信用评价
```javascript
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
```

## 开发说明

### 开发环境
- 操作系统：Windows 10/11
- 开发工具：Visual Studio Code
- 浏览器：Chrome

### 开发原则
1. 前端集成后端功能：所有业务逻辑在前端实现
2. Windows环境支持：使用Windows支持的终端命令
3. 现代美观UI：使用Bootstrap 5 UI组件库
4. 功能完整性：确保所有按钮功能完美实现，逻辑闭环

### 扩展功能
- 实时聊天功能
- 物品推荐算法
- 地图定位交易点
- 支付接口集成
- 移动端APP开发

## 注意事项

1. 数据存储在浏览器本地，清除浏览器数据会导致所有信息丢失
2. 图片上传为模拟功能，实际使用需要后端支持
3. 交易安全需要用户自行保障，建议在校园公共区域进行交易
4. 系统仅作为校园内部交易平台，不承担交易纠纷责任

## 联系方式

如有问题或建议，请联系开发团队。

---

© 2023 校内回收站 - 让校园生活更环保