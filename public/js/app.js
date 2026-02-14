const API_URL = 'http://localhost:5000/api/employees';

// DOM Elements
const employeeForm = document.getElementById('employeeForm');
const tableBody = document.getElementById('tableBody');
const searchInput = document.getElementById('searchInput');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const closeBtn = document.querySelector('.close');

let employees = [];
let editingId = null;

// Event Listeners
employeeForm.addEventListener('submit', addEmployee);
editForm.addEventListener('submit', updateEmployee);
searchInput.addEventListener('keyup', filterEmployees);
closeBtn.addEventListener('click', closeModal);
window.addEventListener('click', (e) => {
    if (e.target === editModal) closeModal();
});

// Load employees on page load
document.addEventListener('DOMContentLoaded', loadEmployees);

// Load all employees
async function loadEmployees() {
    try {
        const response = await fetch(API_URL);
        employees = await response.json();
        displayEmployees(employees);
    } catch (error) {
        console.error('Error loading employees:', error);
        alert('Error loading employees');
    }
}

// Display employees in table
function displayEmployees(data) {
    if (data.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">No employees found</td></tr>';
        return;
    }

    tableBody.innerHTML = data.map(emp => `
        <tr>
            <td>${emp.name}</td>
            <td>${emp.position}</td>
            <td>${emp.email}</td>
            <td>$${emp.salary}</td>
            <td>
                <div class="actions">
                    <button class="edit-btn" onclick="openEditModal('${emp.id}', '${emp.name}', '${emp.position}', '${emp.email}', ${emp.salary})">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee('${emp.id}')">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Add new employee
async function addEmployee(e) {
    e.preventDefault();

    const newEmployee = {
        name: document.getElementById('name').value,
        position: document.getElementById('position').value,
        email: document.getElementById('email').value,
        salary: parseFloat(document.getElementById('salary').value)
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newEmployee)
        });

        if (response.ok) {
            employeeForm.reset();
            loadEmployees();
            alert('Employee added successfully!');
        }
    } catch (error) {
        console.error('Error adding employee:', error);
        alert('Error adding employee');
    }
}

// Open edit modal
function openEditModal(id, name, position, email, salary) {
    editingId = id;
    document.getElementById('editId').value = id;
    document.getElementById('editName').value = name;
    document.getElementById('editPosition').value = position;
    document.getElementById('editEmail').value = email;
    document.getElementById('editSalary').value = salary;
    editModal.style.display = 'block';
}

// Close edit modal
function closeModal() {
    editModal.style.display = 'none';
    editingId = null;
}

// Update employee
async function updateEmployee(e) {
    e.preventDefault();

    const updatedEmployee = {
        name: document.getElementById('editName').value,
        position: document.getElementById('editPosition').value,
        email: document.getElementById('editEmail').value,
        salary: parseFloat(document.getElementById('editSalary').value)
    };

    try {
        const response = await fetch(`${API_URL}/${editingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedEmployee)
        });

        if (response.ok) {
            closeModal();
            loadEmployees();
            alert('Employee updated successfully!');
        }
    } catch (error) {
        console.error('Error updating employee:', error);
        alert('Error updating employee');
    }
}

// Delete employee
async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to delete this employee?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            loadEmployees();
            alert('Employee deleted successfully!');
        }
    } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Error deleting employee');
    }
}

// Filter employees by search
function filterEmployees() {
    const searchTerm = searchInput.value.toLowerCase();
    const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm) ||
        emp.position.toLowerCase().includes(searchTerm) ||
        emp.email.toLowerCase().includes(searchTerm)
    );
    displayEmployees(filtered);
}
