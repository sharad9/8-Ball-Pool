// Inventory Management JavaScript

// Check authentication
checkAuth();

// Modal functions
function openAddStockModal() {
    document.getElementById('addStockModal').classList.add('show');
    setCurrentDateTime();
}

function closeModal() {
    document.getElementById('addStockModal').classList.remove('show');
}

function setCurrentDateTime() {
    const now = new Date();
    const datetime = now.toISOString().slice(0, 16);
    document.getElementById('refillDate').value = datetime;
}

// Edit tank
function editTank(tankId) {
    alert('Edit tank: ' + tankId);
    // Implement edit functionality
}

// Record refill
function recordRefill(tankId) {
    openAddStockModal();
    // Pre-select the tank
    document.getElementById('fuelType').value = tankId;
}

// Handle form submission
document.getElementById('addStockForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const fuelType = document.getElementById('fuelType').value;
    const quantity = document.getElementById('quantity').value;
    const supplier = document.getElementById('supplier').value;
    const cost = document.getElementById('cost').value;
    const invoiceNo = document.getElementById('invoiceNo').value;
    const refillDate = document.getElementById('refillDate').value;
    const notes = document.getElementById('notes').value;

    // In a real application, this would send data to a server
    console.log('Refill recorded:', {
        fuelType,
        quantity,
        supplier,
        cost,
        invoiceNo,
        refillDate,
        notes
    });

    alert('Refill recorded successfully!');
    closeModal();

    // Reset form
    this.reset();
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('addStockModal');
    if (e.target === modal) {
        closeModal();
    }
});
