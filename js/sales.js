// Sales & Transactions JavaScript

// Check authentication
checkAuth();

// Fuel prices
const fuelPrices = {
    'petrol95': 1.50,
    'diesel': 1.30,
    'premium98': 1.65
};

// Modal functions
function openNewSaleModal() {
    document.getElementById('newSaleModal').classList.add('show');
}

function closeModal() {
    document.getElementById('newSaleModal').classList.remove('show');
}

// Calculate total amount based on fuel type and quantity
document.getElementById('saleFuelType')?.addEventListener('change', calculateTotal);
document.getElementById('saleQuantity')?.addEventListener('input', calculateTotal);

function calculateTotal() {
    const fuelType = document.getElementById('saleFuelType').value;
    const quantity = parseFloat(document.getElementById('saleQuantity').value) || 0;

    if (fuelType && quantity > 0) {
        const price = fuelPrices[fuelType];
        const total = (price * quantity).toFixed(2);
        document.getElementById('totalAmount').value = total;
    } else {
        document.getElementById('totalAmount').value = '';
    }
}

// Handle new sale form submission
document.getElementById('newSaleForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const fuelType = document.getElementById('saleFuelType').value;
    const quantity = document.getElementById('saleQuantity').value;
    const paymentMethod = document.getElementById('paymentMethod').value;
    const totalAmount = document.getElementById('totalAmount').value;

    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));

    // In a real application, this would send data to a server
    console.log('Sale completed:', {
        fuelType,
        quantity,
        paymentMethod,
        totalAmount,
        cashier: currentUser.name,
        timestamp: new Date().toISOString()
    });

    alert('Sale completed successfully! Transaction ID: #TXN-' + Math.floor(Math.random() * 10000));
    closeModal();

    // Reset form
    this.reset();
});

// Set default date range for filters
window.addEventListener('DOMContentLoaded', function() {
    const today = new Date();
    const dateFrom = document.getElementById('dateFrom');
    const dateTo = document.getElementById('dateTo');

    if (dateFrom && dateTo) {
        dateTo.valueAsDate = today;

        const weekAgo = new Date();
        weekAgo.setDate(today.getDate() - 7);
        dateFrom.valueAsDate = weekAgo;
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('newSaleModal');
    if (e.target === modal) {
        closeModal();
    }
});
