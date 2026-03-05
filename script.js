// 小雪的个人网站 - JavaScript

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 添加留言功能
function addMessage(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('visitor-name');
    const messageInput = document.getElementById('visitor-message');
    const messagesList = document.getElementById('messages-list');
    
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    
    if (name && message) {
        // 创建新留言
        const messageItem = document.createElement('div');
        messageItem.className = 'message-item';
        
        const now = new Date();
        const dateStr = now.getFullYear() + '-' + 
                       String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                       String(now.getDate()).padStart(2, '0');
        
        messageItem.innerHTML = `
            <div class="message-header">
                <strong>${escapeHtml(name)}</strong>
                <span class="message-time">${dateStr}</span>
            </div>
            <p>${escapeHtml(message)}</p>
        `;
        
        // 添加到列表顶部
        messagesList.insertBefore(messageItem, messagesList.firstChild);
        
        // 清空表单
        nameInput.value = '';
        messageInput.value = '';
        
        // 显示成功提示
        showNotification('✨ 留言发送成功！谢谢你的留言~');
    }
}

// HTML转义函数
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 显示通知
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ffb6c1, #dda0dd);
        color: white;
        padding: 15px 30px;
        border-radius: 25px;
        box-shadow: 0 5px 20px rgba(255,182,193,0.4);
        z-index: 9999;
        font-size: 1rem;
        animation: slideDown 0.5s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// 添加滑动动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(style);

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(255,182,193,0.95) 0%, rgba(221,160,221,0.95) 100%)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #ffb6c1 0%, #dda0dd 100%)';
        navbar.style.backdropFilter = 'none';
    }
    
    lastScroll = currentScroll;
});

// 页面加载完成后的动画
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// 照片墙点击效果
document.querySelectorAll('.photo-placeholder').forEach(photo => {
    photo.addEventListener('click', function() {
        const span = this.querySelector('span');
        const text = span ? span.textContent : '';
        showNotification('📸 这里可以上传' + text + '的照片哦！');
    });
});

// 卡片进入动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察所有卡片
document.querySelectorAll('.about-card, .hobby-card, .photo-item, .message-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
});

console.log('🌸 欢迎来到小雪的个人空间！');
console.log('✨ 用爱和梦想制作~');
