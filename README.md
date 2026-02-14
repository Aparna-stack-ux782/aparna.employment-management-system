# Employment Management System

A simple, modern web application for managing employee information with full CRUD functionality.

## Features

- ✅ Add new employees
- ✅ View all employees in a table
- ✅ Edit employee information
- ✅ Delete employees
- ✅ Search employees by name, position, or email
- ✅ Responsive design
- ✅ Real-time updates

## Tech Stack

- **Backend**: Node.js + Express.js
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Database**: In-memory (easily replaceable with MongoDB/PostgreSQL)
- **API**: RESTful API

## Project Structure

```
employment-management-system/
├── server.js              # Express server and API routes
├── package.json           # Project dependencies
├── .env                   # Environment variables
├── public/                # Frontend files
│   ├── index.html         # Main HTML file
│   ├── css/
│   │   └── style.css      # Styling
│   └── js/
│       └── app.js         # Frontend JavaScript
└── README.md              # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

## Installation

### 1. Clone or navigate to the project directory
```bash
cd "employment management system"
```

### 2. Install dependencies
```bash
npm install
```

### 3. Make sure .env file exists with the port
```
PORT=5000
NODE_ENV=development
```

## Running the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The application will run at **http://localhost:5000**

## API Endpoints

### Get all employees
```
GET /api/employees
```

### Get employee by ID
```
GET /api/employees/:id
```

### Create new employee
```
POST /api/employees
Body: { name, position, email, salary }
```

### Update employee
```
PUT /api/employees/:id
Body: { name, position, email, salary }
```

### Delete employee
```
DELETE /api/employees/:id
```

## Usage

1. **Start the server** using `npm start` or `npm run dev`
2. **Open browser** and navigate to `http://localhost:5000`
3. **Add employees** using the form at the top
4. **Search** for employees using the search bar
5. **Edit** employee details by clicking the Edit button
6. **Delete** an employee by clicking the Delete button

## Example Employee Data

```json
{
  "id": "unique-id",
  "name": "John Doe",
  "position": "Developer",
  "email": "john@example.com",
  "salary": 50000
}
```

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- User authentication and authorization
- Advanced filtering and sorting
- Export to CSV/PDF
- Employee performance tracking
- Salary history
- Department management
- File upload for employee photos

## Troubleshooting

### Port already in use
Change the PORT in `.env` file to an available port (e.g., 3000, 8000)

### CORS errors
Make sure the frontend URL matches where you're accessing the app

### Connection refused
Ensure the server is running on the correct port

## License

ISC

## Author

[Your Name]

---

**Happy Employee Managing! 🚀**
