<?php
require_once 'includes/report_functions.php';

$stats = getOverallStats();
$departmentStats = getDepartmentStats();
$recentHires = getRecentHires();
?>

<div class="mb-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-6">
        <div>
            <h1 class="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p class="text-gray-600 mt-1">Overview of your organization</p>
        </div>
        <button onclick="exportReport()" class="bg-emerald-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-emerald-700 transition-colors">
            <i class="fas fa-download mr-2"></i>
            Export CSV
        </button>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
                <div class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-users text-blue-600"></i>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-600">Total Employees</p>
                    <p class="text-2xl font-bold text-gray-900"><?php echo $stats['total_employees']; ?></p>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
                <div class="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-building text-indigo-600"></i>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-600">Departments</p>
                    <p class="text-2xl font-bold text-gray-900"><?php echo $stats['total_departments']; ?></p>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
                <div class="h-12 w-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-dollar-sign text-emerald-600"></i>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-600">Average Salary</p>
                    <p class="text-2xl font-bold text-gray-900">$<?php echo number_format($stats['average_salary']); ?></p>
                </div>
            </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center">
                <div class="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <i class="fas fa-chart-line text-orange-600"></i>
                </div>
                <div class="ml-4">
                    <p class="text-sm font-medium text-gray-600">Recent Hires</p>
                    <p class="text-2xl font-bold text-gray-900"><?php echo $stats['recent_hires']; ?></p>
                </div>
            </div>
        </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Department Statistics -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center mb-6">
                <i class="fas fa-chart-bar text-gray-400 mr-2"></i>
                <h2 class="text-lg font-semibold text-gray-900">Department Statistics</h2>
            </div>
            <div class="space-y-4">
                <?php foreach ($departmentStats as $index => $dept): ?>
                    <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div class="flex-1">
                            <h3 class="font-medium text-gray-900"><?php echo htmlspecialchars($dept['department_name']); ?></h3>
                            <div class="flex items-center mt-1 text-sm text-gray-600">
                                <i class="fas fa-users mr-1"></i>
                                <?php echo $dept['employee_count']; ?> employees
                                <?php if ($dept['avg_salary']): ?>
                                    <span class="mx-2">•</span>
                                    <i class="fas fa-dollar-sign mr-1"></i>
                                    $<?php echo number_format($dept['avg_salary']); ?> avg
                                <?php endif; ?>
                            </div>
                        </div>
                        <div class="text-right">
                            <div class="text-lg font-semibold text-gray-900">
                                #<?php echo $index + 1; ?>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Recent Hires -->
        <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div class="flex items-center mb-6">
                <i class="fas fa-calendar text-gray-400 mr-2"></i>
                <h2 class="text-lg font-semibold text-gray-900">Recent Hires (Last 30 Days)</h2>
            </div>
            <div class="space-y-4">
                <?php if (empty($recentHires)): ?>
                    <p class="text-gray-500 text-center py-4">No recent hires in the last 30 days</p>
                <?php else: ?>
                    <?php foreach ($recentHires as $hire): ?>
                        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <h3 class="font-medium text-gray-900">
                                    <?php echo htmlspecialchars($hire['first_name'] . ' ' . $hire['last_name']); ?>
                                </h3>
                                <p class="text-sm text-gray-600"><?php echo htmlspecialchars($hire['position']); ?></p>
                                <p class="text-sm text-gray-500"><?php echo htmlspecialchars($hire['department_name']); ?></p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-900 font-medium">
                                    <?php echo date('M j, Y', strtotime($hire['hire_date'])); ?>
                                </p>
                            </div>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>
    </div>
</div>