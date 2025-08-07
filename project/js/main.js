// Employee Management Functions
function openEmployeeModal(id = null) {
    const modal = document.getElementById('employeeModal');
    const title = document.getElementById('employeeModalTitle');
    const submitText = document.getElementById('employeeSubmitText');
    const form = document.getElementById('employeeForm');
    
    if (id) {
        title.textContent = 'Edit Employee';
        submitText.textContent = 'Update Employee';
        loadEmployeeData(id);
    } else {
        title.textContent = 'Add New Employee';
        submitText.textContent = 'Add Employee';
        form.reset();
        document.getElementById('employeeId').value = '';
        updateProfilePreview();
    }
    
    modal.classList.remove('hidden');
}

function closeEmployeeModal() {
    document.getElementById('employeeModal').classList.add('hidden');
}

function loadEmployeeData(id) {
    fetch(`api/employees.php?id=${id}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('employeeId').value = data.id;
            document.getElementById('first_name').value = data.first_name;
            document.getElementById('last_name').value = data.last_name;
            document.getElementById('email').value = data.email;
            document.getElementById('phone').value = data.phone || '';
            document.getElementById('position').value = data.position;
            document.getElementById('department_id').value = data.department_id;
            document.getElementById('salary').value = data.salary || '';
            document.getElementById('hire_date').value = data.hire_date;
            document.getElementById('profile_picture_url').value = data.profile_picture_url || '';
            updateProfilePreview();
        })
        .catch(error => {
            console.error('Error loading employee data:', error);
            showNotification('Failed to load employee data', 'error');
        });
}

function updateProfilePreview() {
    const url = document.getElementById('profile_picture_url').value;
    const preview = document.getElementById('profilePreview');
    const icon = document.getElementById('profileIcon');
    
    if (url) {
        preview.src = url;
        preview.classList.remove('hidden');
        icon.classList.add('hidden');
    } else {
        preview.classList.add('hidden');
        icon.classList.remove('hidden');
    }
}

function editEmployee(id) {
    openEmployeeModal(id);
}

function deleteEmployee(id, name) {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
        fetch(`api/employees.php?id=${id}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification(data.message, 'success');
                setTimeout(() => location.reload(), 1000);
            } else {
                showNotification(data.error, 'error');
            }
        })
        .catch(error => {
            console.error('Error deleting employee:', error);
            showNotification('Failed to delete employee', 'error');
        });
    }
}

// Department Management Functions
function openDepartmentModal(id = null) {
    const modal = document.getElementById('departmentModal');
    const title = document.getElementById('departmentModalTitle');
    const submitText = document.getElementById('departmentSubmitText');
    const form = document.getElementById('departmentForm');
    
    if (id) {
        title.textContent = 'Edit Department';
        submitText.textContent = 'Update Department';
        loadDepartmentData(id);
    } else {
        title.textContent = 'Add New Department';
        submitText.textContent = 'Add Department';
        form.reset();
        document.getElementById('departmentId').value = '';
    }
    
    modal.classList.remove('hidden');
}

function closeDepartmentModal() {
    document.getElementById('departmentModal').classList.add('hidden');
}

function loadDepartmentData(id) {
    fetch(`api/departments.php?id=${id}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('departmentId').value = data.id;
            document.getElementById('department_name').value = data.name;
            document.getElementById('department_description').value = data.description || '';
        })
        .catch(error => {
            console.error('Error loading department data:', error);
            showNotification('Failed to load department data', 'error');
        });
}

function editDepartment(id) {
    openDepartmentModal(id);
}

function deleteDepartment(id, name, employeeCount) {
    if (employeeCount > 0) {
        showNotification('Cannot delete department with existing employees', 'error');
        return;
    }
    
    if (confirm(`Are you sure you want to delete ${name}?`)) {
        fetch(`api/departments.php?id=${id}`, {
            method: 'DELETE'
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showNotification(data.message, 'success');
                setTimeout(() => location.reload(), 1000);
            } else {
                showNotification(data.error, 'error');
            }
        })
        .catch(error => {
            console.error('Error deleting department:', error);
            showNotification('Failed to delete department', 'error');
        });
    }
}

// Report Functions
function exportReport() {
    window.open('api/export.php', '_blank');
    showNotification('Report exported successfully', 'success');
}

// Form Handlers
document.addEventListener('DOMContentLoaded', function() {
    // Employee form handler
    const employeeForm = document.getElementById('employeeForm');
    if (employeeForm) {
        employeeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            const id = data.id;
            
            const url = 'api/employees.php';
            const method = id ? 'PUT' : 'POST';
            
            fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showNotification(data.message, 'success');
                    closeEmployeeModal();
                    setTimeout(() => location.reload(), 1000);
                } else {
                    showNotification(data.error, 'error');
                }
            })
            .catch(error => {
                console.error('Error saving employee:', error);
                showNotification('Failed to save employee', 'error');
            });
        });
    }
    
    // Department form handler
    const departmentForm = document.getElementById('departmentForm');
    if (departmentForm) {
        departmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            const id = data.id;
            
            const url = 'api/departments.php';
            const method = id ? 'PUT' : 'POST';
            
            fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showNotification(data.message, 'success');
                    closeDepartmentModal();
                    setTimeout(() => location.reload(), 1000);
                } else {
                    showNotification(data.error, 'error');
                }
            })
            .catch(error => {
                console.error('Error saving department:', error);
                showNotification('Failed to save department', 'error');
            });
        });
    }
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-500 text-white' :
        type === 'error' ? 'bg-red-500 text-white' :
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}