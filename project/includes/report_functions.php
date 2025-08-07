<?php
require_once 'config/database.php';

function getOverallStats() {
    global $pdo;
    
    // Total employees
    $stmt = $pdo->query("SELECT COUNT(*) as total_employees FROM employees");
    $totalEmployees = $stmt->fetchColumn();
    
    // Total departments
    $stmt = $pdo->query("SELECT COUNT(*) as total_departments FROM departments");
    $totalDepartments = $stmt->fetchColumn();
    
    // Average salary
    $stmt = $pdo->query("SELECT AVG(salary) as avg_salary FROM employees WHERE salary IS NOT NULL");
    $avgSalary = $stmt->fetchColumn() ?: 0;
    
    // Recent hires (last 30 days)
    $stmt = $pdo->query("SELECT COUNT(*) as recent_hires FROM employees WHERE hire_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)");
    $recentHires = $stmt->fetchColumn();
    
    return [
        'total_employees' => $totalEmployees,
        'total_departments' => $totalDepartments,
        'average_salary' => round($avgSalary),
        'recent_hires' => $recentHires
    ];
}

function getDepartmentStats() {
    global $pdo;
    
    $sql = "SELECT d.name as department_name, 
                   COUNT(e.id) as employee_count,
                   AVG(e.salary) as avg_salary,
                   SUM(e.salary) as total_salary
            FROM departments d 
            LEFT JOIN employees e ON d.id = e.department_id 
            GROUP BY d.id, d.name 
            HAVING employee_count > 0
            ORDER BY employee_count DESC";
    
    $stmt = $pdo->query($sql);
    $results = $stmt->fetchAll();
    
    // Round salary values
    foreach ($results as &$result) {
        $result['avg_salary'] = $result['avg_salary'] ? round($result['avg_salary']) : null;
        $result['total_salary'] = $result['total_salary'] ? round($result['total_salary']) : null;
    }
    
    return $results;
}

function getRecentHires() {
    global $pdo;
    
    $sql = "SELECT e.id, e.first_name, e.last_name, e.position, e.hire_date, d.name as department_name
            FROM employees e
            LEFT JOIN departments d ON e.department_id = d.id
            WHERE e.hire_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
            ORDER BY e.hire_date DESC
            LIMIT 5";
    
    $stmt = $pdo->query($sql);
    return $stmt->fetchAll();
}
?>