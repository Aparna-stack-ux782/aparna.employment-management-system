const express = require('express');
const cors = require('cors');
require('dotenv').config();
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// In-memory database (Replace with actual DB later)
let employees = [
  { id: uuidv4(), name: 'John Doe', position: 'Developer', email: 'john@example.com', salary: 50000 },
  { id: uuidv4(), name: 'Jane Smith', position: 'Manager', email: 'jane@example.com', salary: 60000 }
];

// Routes

// Get all employees
app.get('/api/employees', (req, res) => {
  res.json(employees);
});

// Get employee by id
app.get('/api/employees/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === req.params.id);
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  res.json(employee);
});

// Create new employee
app.post('/api/employees', (req, res) => {
  const { name, position, email, salary } = req.body;
  
  if (!name || !position || !email || !salary) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const newEmployee = {
    id: uuidv4(),
    name,
    position,
    email,
    salary
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// Update employee
app.put('/api/employees/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === req.params.id);
  
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  const { name, position, email, salary } = req.body;
  
  if (name) employee.name = name;
  if (position) employee.position = position;
  if (email) employee.email = email;
  if (salary) employee.salary = salary;

  res.json(employee);
});

// Delete employee
app.delete('/api/employees/:id', (req, res) => {
  const index = employees.findIndex(emp => emp.id === req.params.id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  const deletedEmployee = employees.splice(index, 1);
  res.json(deletedEmployee[0]);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
