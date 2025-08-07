# Employee Management System

A comprehensive PHP-based Employee Management System with MySQL database backend.

## Features

### Authentication & User Roles
- Secure login system with session management
- Role-based access control (Admin & User)
- Password hashing for security

### Employee Management
- Add, edit, and delete employee records
- Upload employee profile pictures
- Search employees by name, email, or position
- Filter employees by department
- Comprehensive employee profiles with contact information

### Department Management
- Create and manage departments
- Edit department information
- Delete departments (with employee validation)
- View employee count per department

### Reporting & Analytics
- Dashboard with key statistics
- Department-wise employee distribution
- Salary analytics and averages
- Recent hires tracking (last 30 days)
- Export reports to CSV format

### Access Control
- **Admins**: Full CRUD operations on all data
- **Users**: Read-only access to view data

## Technical Stack

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Icons**: Font Awesome
- **Styling**: Tailwind CSS via CDN

## Installation

1. **Database Setup**
   ```bash
   # Import the database schema
   mysql -u root -p < database/schema.sql
   ```

2. **Configuration**
   - Update database credentials in `config/database.php`
   - Ensure your web server has PHP 7.4+ and MySQL support

3. **Web Server**
   - Place files in your web server document root
   - Ensure proper permissions for file uploads (if needed)

## Default Login Credentials

### Admin Account
- **Email**: admin@company.com
- **Password**: admin123

### User Account
- **Email**: user@company.com
- **Password**: user123

## File Structure

```
├── api/                    # REST API endpoints
│   ├── employees.php       # Employee CRUD operations
│   ├── departments.php     # Department CRUD operations
│   └── export.php          # Report export functionality
├── config/
│   └── database.php        # Database configuration
├── database/
│   └── schema.sql          # Database schema and sample data
├── includes/               # PHP includes and functions
│   ├── auth.php           # Authentication functions
│   ├── employee_functions.php
│   ├── department_functions.php
│   └── report_functions.php
├── js/
│   └── main.js            # Frontend JavaScript
├── modals/                # Modal components
│   ├── employee_modal.php
│   └── department_modal.php
├── pages/                 # Main application pages
│   ├── employees.php
│   ├── departments.php
│   └── reports.php
├── index.php              # Main application entry point
├── login.php              # Login page
└── logout.php             # Logout handler
```

## Security Features

- Password hashing using PHP's `password_hash()`
- SQL injection prevention with prepared statements
- Session-based authentication
- Role-based access control
- Input validation and sanitization

## Browser Compatibility

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and desktop
- Progressive enhancement with JavaScript

## License

This project is open source and available under the MIT License.