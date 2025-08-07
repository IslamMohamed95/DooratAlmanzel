<?php
session_start();
require_once '../config/database.php';
require_once '../includes/auth.php';
require_once '../includes/employee_functions.php';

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
                $employee = getEmployeeById($_GET['id']);
                if ($employee) {
                    echo json_encode($employee);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Employee not found']);
                }
            } else {
                $employees = getEmployees();
                echo json_encode($employees);
            }
            break;
            
        case 'POST':
            requireAdmin();
            $data = json_decode(file_get_contents('php://input'), true);
            
            if (createEmployee($data)) {
                echo json_encode(['success' => true, 'message' => 'Employee created successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to create employee']);
            }
            break;
            
        case 'PUT':
            requireAdmin();
            $data = json_decode(file_get_contents('php://input'), true);
            $id = $data['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'Employee ID is required']);
                break;
            }
            
            if (updateEmployee($id, $data)) {
                echo json_encode(['success' => true, 'message' => 'Employee updated successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to update employee']);
            }
            break;
            
        case 'DELETE':
            requireAdmin();
            $id = $_GET['id'] ?? null;
            
            if (!$id) {
                http_response_code(400);
                echo json_encode(['error' => 'Employee ID is required']);
                break;
            }
            
            if (deleteEmployee($id)) {
                echo json_encode(['success' => true, 'message' => 'Employee deleted successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to delete employee']);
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