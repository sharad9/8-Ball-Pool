// Reports & Analytics JavaScript

// Check authentication
checkAuth();

// Set default date range
window.addEventListener('DOMContentLoaded', function() {
    const today = new Date();
    const dateFrom = document.getElementById('reportDateFrom');
    const dateTo = document.getElementById('reportDateTo');

    if (dateFrom && dateTo) {
        dateTo.valueAsDate = today;

        const weekAgo = new Date();
        weekAgo.setDate(today.getDate() - 7);
        dateFrom.valueAsDate = weekAgo;
    }
});

// Generate report button
document.querySelector('.btn-primary')?.addEventListener('click', function() {
    alert('Report generation feature - This would generate and display the selected report.');
});

// Export reports
document.querySelectorAll('.btn-small').forEach(btn => {
    if (btn.textContent.includes('Export')) {
        btn.addEventListener('click', function() {
            alert('Export feature - This would export the report to CSV/PDF format.');
        });
    }
});
