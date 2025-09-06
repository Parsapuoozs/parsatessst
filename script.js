// مدیریت پیام خوش‌آمدگویی
function showWelcomeMessage() {
    // بررسی کنید که آیا کاربر قبلاً این پیام را دیده است یا نه
    if (!localStorage.getItem('welcomeSeen')) {
        document.getElementById('welcomeText').textContent = welcomeMessage;
        document.getElementById('welcomeMessage').style.display = 'flex';
    }
}

function closeWelcome() {
    document.getElementById('welcomeMessage').style.display = 'none';
    // ذخیره اینکه کاربر پیام را دیده است
    localStorage.setItem('welcomeSeen', 'true');
}

// تولید لیست DNS
function renderDNSList(servers) {
    const dnsList = document.getElementById('dns-list');
    dnsList.innerHTML = '';
    
    if (servers.length === 0) {
        dnsList.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>هیچ نتیجه‌ای یافت نشد</h3>
                <p>لطفا فیلترهای جستجو را تغییر دهید</p>
            </div>
        `;
        return;
    }
    
    servers.forEach(server => {
        const dnsCard = document.createElement('div');
        dnsCard.className = 'dns-card';
        dnsCard.innerHTML = `
            <div class="dns-address">${server.primary}</div>
            ${server.secondary ? `<div class="dns-secondary">${server.secondary}</div>` : ''}
            <div class="dns-tags">
                ${server.tags.map(tag => `<span class="dns-tag" onclick="searchByTag('${tag}')">#${tag}</span>`).join('')}
            </div>
            <div class="dns-stats">
                <div class="compatibility">
                    سازگاری: ${server.compatibility}%
                </div>
                <button class="stats-btn" onclick="showStats(${server.id}, '${server.primary}')">
                    مشاهده آمار
                </button>
            </div>
        `;
        dnsList.appendChild(dnsCard);
    });
}

// تولید نظرات کاربران
function renderUserReviews() {
    const reviewsContainer = document.getElementById('reviewsContainer');
    reviewsContainer.innerHTML = '';
    
    userReviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-card';
        
        // تولید ستاره‌های امتیاز
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= review.rating) {
                stars += '<i class="fas fa-star"></i>';
            } else {
                stars += '<i class="far fa-star"></i>';
            }
        }
        
        reviewElement.innerHTML = `
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">
                        ${review.name.charAt(0)}
                    </div>
                    <div class="reviewer-details">
                        <h4>${review.name}</h4>
                        <p>${review.city}</p>
                    </div>
                </div>
                <div class="review-rating">
                    ${stars}
                    <span>${review.date}</span>
                </div>
            </div>
            <div class="review-content">
                <p>${review.comment}</p>
            </div>
        `;
        
        reviewsContainer.appendChild(reviewElement);
    });
}

// جستجو بر اساس تگ
function searchByTag(tag) {
    document.getElementById('console-type').value = '';
    document.getElementById('provider').value = '';
    document.getElementById('service-type').value = '';
    
    const filteredServers = dnsServers.filter(server => {
        return server.tags.includes(tag);
    });
    
    renderDNSList(filteredServers);
}

// فیلتر کردن DNSها
function filterDNS() {
    const consoleType = document.getElementById('console-type').value;
    const provider = document.getElementById('provider').value;
    const serviceType = document.getElementById('service-type').value;
    
    const filteredServers = dnsServers.filter(server => {
        const consoleMatch = !consoleType || server.console === consoleType;
        const providerMatch = !provider || server.provider === provider;
        const serviceMatch = !serviceType || server.service === serviceType;
        
        return consoleMatch && providerMatch && serviceMatch;
    });
    
    renderDNSList(filteredServers);
}

// مدیریت مودال
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.style.display = 'none';
    });
}

// باز کردن مودال آمار
function showStats(dnsId, dnsAddress) {
    const stats = dnsStats[dnsId];
    
    document.getElementById('stats-modal-title').textContent = `آمار DNS: ${dnsAddress}`;
    document.getElementById('stats-modal-desc').textContent = `اطلاعات آماری درباره عملکرد ${dnsAddress}`;
    
    // ایجاد نمودار رضایت کاربران
    const satisfactionCtx = document.getElementById('satisfaction-chart').getContext('2d');
    if (window.satisfactionChart) {
        window.satisfactionChart.destroy();
    }
    window.satisfactionChart = new Chart(satisfactionCtx, {
        type: 'bar',
        data: {
            labels: ['بسیار ضعیف', 'ضعیف', 'متوسط', 'خوب', 'عالی'],
            datasets: [{
                label: 'میزان رضایت',
                data: stats.satisfaction,
                backgroundColor: [
                    '#ff7675', '#fdcb6e', '#00cec9', '#74b9ff', '#55efc4'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'درصد کاربران'
                    }
                }
            }
        }
    });
    
    // ایجاد نمودار دستگاه‌ها
    const deviceCtx = document.getElementById('device-chart').getContext('2d');
    if (window.deviceChart) {
        window.deviceChart.destroy();
    }
    window.deviceChart = new Chart(deviceCtx, {
        type: 'doughnut',
        data: {
            labels: ['PlayStation', 'Xbox'],
            datasets: [{
                data: stats.devices,
                backgroundColor: [
                    '#6c5ce7', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // ایجاد نمودار سرویس‌دهنده‌ها
    const providerCtx = document.getElementById('provider-chart').getContext('2d');
    if (window.providerChart) {
        window.providerChart.destroy();
    }
    window.providerChart = new Chart(providerCtx, {
        type: 'pie',
        data: {
            labels: ['ایرانسل', 'همراه اول', 'رایتل', 'شاتل'],
            datasets: [{
                data: stats.providers,
                backgroundColor: [
                    '#e84393', '#0984e3', '#fdcb6e', '#00b894'
                ]
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    openModal('stats-modal');
}

// باز کردن مودال ارسال DNS
function openSubmitModal() {
    openModal('submit-modal');
}

// ارسال DNS از طریق تلگرام
function submitDNS() {
    window.open('https://t.me/Parsapuoozs', '_blank');
}

// باز کردن پشتیبانی تلگرام
function openSupport() {
    window.open('https://t.me/Parsapuoozs', '_blank');
}

// پیوستن به کاربران
function joinUsers() {
    // بررسی اگر کاربر قبلاً پیوسته است
    if (localStorage.getItem('userJoined')) {
        alert('شما قبلاً به جمع کاربران ما پیوسته‌اید! از حمایت شما متشکریم.');
        return;
    }
    
    // افزایش تعداد کاربران
    usersCount++;
    
    // ذخیره در localStorage برای نگهداری در مرورگر کاربر
    localStorage.setItem('userJoined', 'true');
    localStorage.setItem('usersCount', usersCount);
    
    // غیرفعال کردن دکمه
    document.getElementById('joinButton').disabled = true;
    document.getElementById('joinButton').innerHTML = '<i class="fas fa-check"></i> قبلاً پیوسته‌اید';
    document.getElementById('joinButton').style.backgroundColor = '#00b894';
    
    // به روز رسانی نمایش تعداد کاربران
    document.getElementById('usersCountDisplay').textContent = usersCount;
    document.getElementById('liveUsersCount').textContent = usersCount;
    
    // نمایش پیام موفقیت
    alert('با تشکر از پیوستن شما! اکنون یکی از ' + usersCount + ' کاربر ما هستید.');
}

// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', function() {
    // بررسی اگر کاربر قبلاً پیوسته است
    if (localStorage.getItem('userJoined')) {
        usersCount = parseInt(localStorage.getItem('usersCount')) || usersCount;
        
        // غیرفعال کردن دکمه
        document.getElementById('joinButton').disabled = true;
        document.getElementById('joinButton').innerHTML = '<i class="fas fa-check"></i> قبلاً پیوسته‌اید';
        document.getElementById('joinButton').style.backgroundColor = '#00b894';
    }
    
    // نمایش تعداد کاربران
    document.getElementById('usersCountDisplay').textContent = usersCount;
    document.getElementById('liveUsersCount').textContent = usersCount;
    
    // نمایش پیام خوش‌آمدگویی
    showWelcomeMessage();
    
    // نمایش لیست DNSها
    renderDNSList(dnsServers);
    
    // نمایش نظرات کاربران
    renderUserReviews();
});