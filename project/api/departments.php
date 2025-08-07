<?php
session_start();
require_once '../config/database.php';
require_once '../includes/auth.php';
require_once '../includes/department_functions.php';

header('Content-Type: application/json');

if (!isLoggedIn()) {
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized']);
    exit();
}

$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':
            if (isset($_GET['id'])) {
                $department = getDepartmentById($_GET['id']);
                if ($department) {
                    echo json_encode($department);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Department not found']);
                }
            } else {
                $departments = getDepartmentsWithEmployeeCount();
                echo json_encode($departments);
            }
            break;
            
        case 'POST':
            requireAdmin();
            $data = json_decode(file_get_contents('php://input'), true);
            
            if (createDepartment($data)) {
                echo json_encode(['success' => true, 'message' => 'Department created successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to create department']);
            }
            break;
            
        case 'PUT':
            requireAdmin();
            $data = json_decode(file_get_contents('php://input'), true);
            $id = $data['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'Department ID is required']);
                break;
            }
            
            if (updateDepartment($id, $data)) {
                echo json_encode(['success' => true, 'message' => 'Department updated successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to update department']);
            }
            break;
            
        case 'DELETE':
            requireAdmin();
            $id = $_GET['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'Department ID is required']);
                break;
            }
            
            if (deleteDepartment($id)) {
                echo json_encode(['success' => true, 'message' => 'Department deleted successfully']);
            } else {
                http_response_code(400);
                echo json_encode(['error' => 'Cannot delete department with existing employees']);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}
?>