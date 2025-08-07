<?php
session_start();
require_once '../config/database.php';
require_once '../includes/auth.php';
require_once '../includes/report_functions.php';

if (!isLoggedIn()) {
    http_response_code(401);
    exit('Unauthorized');
}

$departmentStats = getDepartmentStats();

// Set headers for CSV download
header('Content-Type: text/csv');
header('Content-Disposition: attachment; filename="employee-report-' . date('Y-m-d') . '.csv"');

// Open output stream
$output = fopen('php://output', 'w');

// Write CSV headers
fputcsv($output, ['Department', 'Employees', 'Average Salary', 'Total Salary']);

// Write data rows
foreach ($departmentStats as $dept) {
    fputcsv($output, [
        $dept['department_name'],
        $dept['employee_count'],
        $dept['avg_salary'] ? '$' . number_format($dept['avg_salary']) : 'N/A',
        $dept['total_salary'] ? '$' . number_format($dept['total_salary']) : 'N/A'
    ]);
}

fclose($output);
?>