<?php
require_once 'config/database.php';

function getDepartmentsWithEmployeeCount() {
    global $pdo;
    
    $sql = "SELECT d.*, COUNT(e.id) as employee_count 
            FROM departments d 
            LEFT JOIN employees e ON d.id = e.department_id 
            GROUP BY d.id 
            ORDER BY d.name";
    
    $stmt = $pdo->query($sql);
    return $stmt->fetchAll();
}

function getDepartmentById($id) {
    global $pdo;
    
    $stmt = $pdo->prepare("SELECT * FROM departments WHERE id = ?");
    $stmt->execute([$id]);
    
    return $stmt->fetch();
}

function createDepartment($data) {
    global $pdo;
    
    $sql = "INSERT INTO departments (name, description) VALUES (?, ?)";
    
    $stmt = $pdo->prepare($sql);
    return $stmt->execute([
        $data['name'],
        $data['description'] ?: null
    ]);
}

function updateDepartment($id, $data) {
    global $pdo;
    
    $sql = "UPDATE departments SET name = ?, description = ?, updated_at = NOW() WHERE id = ?";
    
    $stmt = $pdo->prepare($sql);
    return $stmt->execute([
        $data['name'],
        $data['description'] ?: null,
        $id
    ]);
}

function deleteDepartment($id) {
    global $pdo;
    
    // Check if department has employees
    $stmt = $pdo->prepare("SELECT COUNT(*) FROM employees WHERE department_id = ?");
    $stmt->execute([$id]);
    
    if ($stmt->fetchColumn() > 0) {
        return false; // Cannot delete department with employees
    }
    
    $stmt = $pdo->prepare("DELETE FROM departments WHERE id = ?");
    return $stmt->execute([$id]);
}
?>