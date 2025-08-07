<?php
require_once 'config/database.php';

function getEmployees($search = '', $department_filter = '') {
    global $pdo;
    
    $sql = "SELECT e.*, d.name as department_name 
            FROM employees e 
            LEFT JOIN departments d ON e.department_id = d.id 
            WHERE 1=1";
    
    $params = [];
    
    if ($search) {
        $sql .= " AND (e.first_name LIKE ? OR e.last_name LIKE ? OR e.email LIKE ? OR e.position LIKE ?)";
        $searchTerm = "%$search%";
        $params = array_merge($params, [$searchTerm, $searchTerm, $searchTerm, $searchTerm]);
    }
    
    if ($department_filter) {
        $sql .= " AND e.department_id = ?";
        $params[] = $department_filter;
    }
    
    $sql .= " ORDER BY e.first_name, e.last_name";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    
    return $stmt->fetchAll();
}

function getEmployeeById($id) {
    global $pdo;
    
    $stmt = $pdo->prepare("SELECT * FROM employees WHERE id = ?");
    $stmt->execute([$id]);
    
    return $stmt->fetch();
}

function createEmployee($data) {
    global $pdo;
    
    $sql = "INSERT INTO employees (first_name, last_name, email, phone, position, department_id, salary, hire_date, profile_picture_url) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    $stmt = $pdo->prepare($sql);
    return $stmt->execute([
        $data['first_name'],
        $data['last_name'],
        $data['email'],
        $data['phone'] ?: null,
        $data['position'],
        $data['department_id'],
        $data['salary'] ?: null,
        $data['hire_date'],
        $data['profile_picture_url'] ?: null
    ]);
}

function updateEmployee($id, $data) {
    global $pdo;
    
    $sql = "UPDATE employees 
            SET first_name = ?, last_name = ?, email = ?, phone = ?, position = ?, 
                department_id = ?, salary = ?, hire_date = ?, profile_picture_url = ?, updated_at = NOW()
            WHERE id = ?";
    
    $stmt = $pdo->prepare($sql);
    return $stmt->execute([
        $data['first_name'],
        $data['last_name'],
        $data['email'],
        $data['phone'] ?: null,
        $data['position'],
        $data['department_id'],
        $data['salary'] ?: null,
        $data['hire_date'],
        $data['profile_picture_url'] ?: null,
        $id
    ]);
}

function deleteEmployee($id) {
    global $pdo;
    
    $stmt = $pdo->prepare("DELETE FROM employees WHERE id = ?");
    return $stmt->execute([$id]);
}

function getDepartments() {
    global $pdo;
    
    $stmt = $pdo->query("SELECT * FROM departments ORDER BY name");
    return $stmt->fetchAll();
}
?>