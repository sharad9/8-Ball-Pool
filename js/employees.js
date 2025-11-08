// Employee Management JavaScript

// Check authentication
checkAuth();

// Modal functions
function openAddEmployeeModal() {
    document.getElementById('addEmployeeModal').classList.add('show');
}

function closeModal() {
    document.getElementById('addEmployeeModal').classList.remove('show');
}

// Handle add employee form submission
document.getElementById('addEmployeeForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const role = document.getElementById('role').value;
    const salary = document.getElementById('salary').value;
    const shiftStart = document.getElementById('shiftStart').value;
    const shiftEnd = document.getElementById('shiftEnd').value;
    const address = document.getElementById('address').value;

    // In a real application, this would send data to a server
    console.log('Employee added:', {
        firstName,
        lastName,
        email,
        phone,
        role,
        salary,
        shiftStart,
        shiftEnd,
        address,
        addedBy: JSON.parse(sessionStorage.getItem('currentUser')).name,
        timestamp: new Date().toISOString()
    });

    alert('Employee added successfully!');
    closeModal();

    // Reset form
    this.reset();
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('addEmployeeModal');
    if (e.target === modal) {
        closeModal();
    }
});
