// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    initSummaryCards();
    initCharts();
    initRecentActivity();
    initTable();
    initThemeToggle();
});

// Animate summary cards
function initSummaryCards() {
    animateValue('totalUsers', 0, dashboardData.summary.totalUsers, 1500);
    animateValue('revenue', 0, dashboardData.summary.revenue, 1500, '$');
    animateValue('orders', 0, dashboardData.summary.orders, 1500);
    animateValue('sessions', 0, dashboardData.summary.sessions, 1500);
}

function animateValue(id, start, end, duration, prefix = '') {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = prefix + Math.floor(current).toLocaleString();
    }, 16);
}

// Initialize charts
function initCharts() {
    const chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') } }
        },
        scales: {
            y: {
                ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-secondary') },
                grid: { color: getComputedStyle(document.body).getPropertyValue('--border-color') }
            },
            x: {
                ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-secondary') },
                grid: { color: getComputedStyle(document.body).getPropertyValue('--border-color') }
            }
        }
    };

    // Line Chart
    new Chart(document.getElementById('lineChart'), {
        type: 'line',
        data: {
            labels: dashboardData.monthlyTrends.labels,
            datasets: [{
                label: 'Users',
                data: dashboardData.monthlyTrends.users,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }, {
                label: 'Revenue',
                data: dashboardData.monthlyTrends.revenue.map(v => v / 100),
                borderColor: '#48bb78',
                backgroundColor: 'rgba(72, 187, 120, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: chartOptions
    });

    // Bar Chart
    new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: {
            labels: dashboardData.categorySales.labels,
            datasets: [{
                label: 'Sales',
                data: dashboardData.categorySales.data,
                backgroundColor: ['#667eea', '#48bb78', '#ed8936', '#9f7aea', '#f56565', '#38b2ac']
            }]
        },
        options: chartOptions
    });

    // Doughnut Chart
    new Chart(document.getElementById('doughnutChart'), {
        type: 'doughnut',
        data: {
            labels: dashboardData.revenueDistribution.labels,
            datasets: [{
                data: dashboardData.revenueDistribution.data,
                backgroundColor: ['#667eea', '#48bb78', '#ed8936', '#9f7aea']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { labels: { color: getComputedStyle(document.body).getPropertyValue('--text-primary') } }
            }
        }
    });
}

// Recent Activity
function initRecentActivity() {
    const activityList = document.getElementById('activityList');
    activityList.innerHTML = dashboardData.recentActivity.map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${activity.color}">
                <i class="fas ${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <p>${activity.message}</p>
                <small>${activity.time}</small>
            </div>
        </div>
    `).join('');
}

// Table functionality
let currentPage = 1;
let itemsPerPage = 5;
let filteredData = [...dashboardData.transactions];
let sortColumn = null;
let sortDirection = 'asc';

function initTable() {
    renderTable();
    
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('statusFilter').addEventListener('change', handleFilter);
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => handleSort(th.dataset.sort));
    });
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    filteredData = dashboardData.transactions.filter(t => 
        t.id.toLowerCase().includes(query) || 
        t.customer.toLowerCase().includes(query)
    );
    applyStatusFilter();
    currentPage = 1;
    renderTable();
}

function handleFilter() {
    applyStatusFilter();
    currentPage = 1;
    renderTable();
}

function applyStatusFilter() {
    const status = document.getElementById('statusFilter').value;
    if (status) {
        filteredData = filteredData.filter(t => t.status === status);
    }
}

function handleSort(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = column;
        sortDirection = 'asc';
    }
    
    filteredData.sort((a, b) => {
        let valA = a[column];
        let valB = b[column];
        
        if (column === 'amount') {
            valA = parseFloat(valA);
            valB = parseFloat(valB);
        }
        
        if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
        return 0;
    });
    
    renderTable();
}

function renderTable() {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);
    
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = pageData.map(t => `
        <tr>
            <td>${t.id}</td>
            <td>${t.customer}</td>
            <td>$${t.amount.toLocaleString()}</td>
            <td><span class="status-badge ${t.status}">${t.status}</span></td>
            <td>${t.date}</td>
        </tr>
    `).join('');
    
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    let html = `<button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>`;
    
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `<button class="${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += `<button disabled>...</button>`;
        }
    }
    
    html += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>`;
    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    renderTable();
}

// Theme toggle
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        toggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}
