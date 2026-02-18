const dashboardData = {
    summary: {
        totalUsers: 12847,
        revenue: 84532,
        orders: 3421,
        sessions: 1893
    },
    
    monthlyTrends: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        users: [3200, 3800, 4100, 4500, 5200, 5800, 6400, 7100, 7800, 8500, 9200, 10100],
        revenue: [45000, 52000, 48000, 61000, 68000, 72000, 79000, 85000, 91000, 98000, 105000, 112000]
    },
    
    categorySales: {
        labels: ['Electronics', 'Clothing', 'Food', 'Books', 'Sports', 'Home'],
        data: [45000, 32000, 28000, 18000, 22000, 35000]
    },
    
    revenueDistribution: {
        labels: ['Product Sales', 'Services', 'Subscriptions', 'Other'],
        data: [55, 25, 15, 5]
    },
    
    recentActivity: [
        { type: 'user', icon: 'fa-user-plus', color: '#667eea', message: 'New user registered: Sarah Johnson', time: '2 minutes ago' },
        { type: 'order', icon: 'fa-shopping-bag', color: '#48bb78', message: 'Order #3421 completed successfully', time: '15 minutes ago' },
        { type: 'payment', icon: 'fa-credit-card', color: '#ed8936', message: 'Payment received: $2,450', time: '1 hour ago' },
        { type: 'alert', icon: 'fa-exclamation-triangle', color: '#f56565', message: 'Server response time increased', time: '2 hours ago' },
        { type: 'user', icon: 'fa-user-check', color: '#9f7aea', message: 'User profile updated: Mike Wilson', time: '3 hours ago' },
        { type: 'order', icon: 'fa-box', color: '#38b2ac', message: 'New order placed: #3422', time: '4 hours ago' }
    ],
    
    transactions: [
        { id: 'TXN001', customer: 'John Doe', amount: 1250, status: 'completed', date: '2024-01-15' },
        { id: 'TXN002', customer: 'Jane Smith', amount: 890, status: 'completed', date: '2024-01-15' },
        { id: 'TXN003', customer: 'Mike Johnson', amount: 2100, status: 'pending', date: '2024-01-14' },
        { id: 'TXN004', customer: 'Sarah Williams', amount: 450, status: 'completed', date: '2024-01-14' },
        { id: 'TXN005', customer: 'David Brown', amount: 1680, status: 'failed', date: '2024-01-13' },
        { id: 'TXN006', customer: 'Emily Davis', amount: 920, status: 'completed', date: '2024-01-13' },
        { id: 'TXN007', customer: 'Chris Wilson', amount: 3400, status: 'completed', date: '2024-01-12' },
        { id: 'TXN008', customer: 'Amanda Taylor', amount: 780, status: 'pending', date: '2024-01-12' },
        { id: 'TXN009', customer: 'Robert Martinez', amount: 1950, status: 'completed', date: '2024-01-11' },
        { id: 'TXN010', customer: 'Lisa Anderson', amount: 560, status: 'completed', date: '2024-01-11' },
        { id: 'TXN011', customer: 'James Thomas', amount: 2300, status: 'pending', date: '2024-01-10' },
        { id: 'TXN012', customer: 'Patricia Jackson', amount: 1100, status: 'failed', date: '2024-01-10' },
        { id: 'TXN013', customer: 'Michael White', amount: 890, status: 'completed', date: '2024-01-09' },
        { id: 'TXN014', customer: 'Jennifer Harris', amount: 1450, status: 'completed', date: '2024-01-09' },
        { id: 'TXN015', customer: 'William Martin', amount: 670, status: 'pending', date: '2024-01-08' }
    ]
};
