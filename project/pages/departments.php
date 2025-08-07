<?php
require_once 'includes/department_functions.php';

$departments = getDepartmentsWithEmployeeCount();
?>

<div class="mb-6">
    <div class="flex justify-between items-center mb-6">
        <div>
            <h1 class="text-2xl font-bold text-gray-900">Departments</h1>
            <p class="text-gray-600 mt-1"><?php echo count($departments); ?> departments total</p>
        </div>
        <button onclick="openDepartmentModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors">
            <i class="fas fa-plus mr-2"></i>
            Add Department
        </button>
    </div>

    <!-- Department Grid -->
    <?php if (empty($departments)): ?>
        <div class="text-center py-12">
            <i class="fas fa-building text-gray-400 text-5xl mb-4"></i>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No departments found</h3>
            <p class="text-gray-600">Get started by adding your first department</p>
        </div>
    <?php else: ?>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php foreach ($departments as $department): ?>
                <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <!-- Header -->
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex items-center">
                            <div class="h-12 w-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                                <i class="fas fa-building text-indigo-600"></i>
                            </div>
                            <div class="ml-3">
                                <h3 class="text-lg font-semibold text-gray-900"><?php echo htmlspecialchars($department['name']); ?></h3>
                                <div class="flex items-center text-sm text-gray-600 mt-1">
                                    <i class="fas fa-users mr-1"></i>
                                    <?php echo $department['employee_count']; ?> employees
                                </div>
                            </div>
                        </div>
                        <div class="flex gap-1">
                            <button onclick="editDepartment(<?php echo $department['id']; ?>)" class="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button onclick="deleteDepartment(<?php echo $department['id']; ?>, '<?php echo htmlspecialchars($department['name']); ?>', <?php echo $department['employee_count']; ?>)" class="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>

                    <!-- Description -->
                    <?php if ($department['description']): ?>
                        <p class="text-gray-600 text-sm mb-4"><?php echo htmlspecialchars($department['description']); ?></p>
                    <?php endif; ?>

                    <!-- Created Date -->
                    <div class="pt-4 border-t border-gray-100">
                        <p class="text-xs text-gray-500">
                            Created <?php echo date('M j, Y', strtotime($department['created_at'])); ?>
                        </p>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<!-- Department Modal -->
<?php include 'modals/department_modal.php'; ?>