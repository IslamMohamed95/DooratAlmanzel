<?php
session_start();
require_once 'config/database.php';
require_once 'includes/auth.php';

// Redirect to login if not authenticated
if (!isLoggedIn()) {
    header('Location: login.php');
    exit();
}

$current_page = isset($_GET['page']) ? $_GET['page'] : 'employees';
$user_role = $_SESSION['user_role'];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Employee Management System</title>
    <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        .sidebar-transition { transition: transform 0.3s ease-in-out; }
        .fade-in { animation: fadeIn 0.3s ease-in; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    </style>
</head>
<body class="bg-gray-50">
    <div class="min-h-screen flex">
        <!-- Sidebar -->
        <div class="w-64 bg-white shadow-lg">
            <div class="p-6 border-b border-gray-200">
                <h1 class="text-xl font-bold text-gray-900">EMS</h1>
            </div>
            
            <nav class="mt-6 px-4">
                <a href="?page=employees" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-2 <?php echo $current_page === 'employees' ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' : 'text-gray-600 hover:bg-gray-50'; ?>">
                    <i class="fas fa-users mr-3"></i>
                    Employees
                </a>
                
                <?php if ($user_role === 'admin'): ?>
                <a href="?page=departments" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-2 <?php echo $current_page === 'departments' ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' : 'text-gray-600 hover:bg-gray-50'; ?>">
                    <i class="fas fa-building mr-3"></i>
                    Departments
                </a>
                <?php endif; ?>
                
                <a href="?page=reports" class="flex items-center px-4 py-3 text-sm font-medium rounded-lg mb-2 <?php echo $current_page === 'reports' ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' : 'text-gray-600 hover:bg-gray-50'; ?>">
                    <i class="fas fa-chart-bar mr-3"></i>
                    Reports
                </a>
            </nav>
            
            <div class="absolute bottom-0 w-64 p-4 border-t border-gray-200">
                <div class="flex items-center mb-4">
                    <div class="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <i class="fas fa-user text-blue-600 text-sm"></i>
                    </div>
                    <div class="ml-3">
                        <p class="text-sm font-medium text-gray-900"><?php echo htmlspecialchars($_SESSION['user_email']); ?></p>
                        <p class="text-xs text-gray-500 capitalize"><?php echo htmlspecialchars($_SESSION['user_role']); ?></p>
                    </div>
                </div>
                <a href="logout.php" class="flex items-center px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
                    <i class="fas fa-sign-out-alt mr-3"></i>
                    Sign Out
                </a>
            </div>
        </div>
        
        <!-- Main Content -->
        <div class="flex-1">
            <main class="p-6 fade-in">
                <?php
                switch ($current_page) {
                    case 'employees':
                        include 'pages/employees.php';
                        break;
                    case 'departments':
                        if ($user_role === 'admin') {
                            include 'pages/departments.php';
                        } else {
                            include 'pages/employees.php';
                        }
                        break;
                    case 'reports':
                        include 'pages/reports.php';
                        break;
                    default:
                        include 'pages/employees.php';
                }
                ?>
            </main>
        </div>
    </div>
    
    <script src="js/main.js"></script>
</body>
</html>