<?php
require_once 'includes/employee_functions.php';

$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$department_filter = isset($_GET['department']) ? $_GET['department'] : '';

$employees = getEmployees($search, $department_filter);
$departments = getDepartments();
?>

<div class="mb-6">
    <div class="flex justify-between items-center mb-6">
        <div>
            <h1 class="text-2xl font-bold text-gray-900">Employees</h1>
            <p class="text-gray-600 mt-1"><?php echo count($employees); ?> employees total</p>
        </div>
        <?php if (isAdmin()): ?>
            <button onclick="openEmployeeModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors">
                <i class="fas fa-plus mr-2"></i>
                Add Employee
            </button>
        <?php endif; ?>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <form method="GET" class="flex flex-col sm:flex-row gap-4">
            <input type="hidden" name="page" value="employees">
            <div class="flex-1">
                <div class="relative">
                    <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                    <input
                        type="text"
                        name="search"
                        value="<?php echo htmlspecialchars($search); ?>"
                        placeholder="Search employees..."
                        class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                </div>
            </div>
            <div class="sm:w-48">
                <select name="department" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">All Departments</option>
                    <?php foreach ($departments as $dept): ?>
                        <option value="<?php echo $dept['id']; ?>" <?php echo $department_filter == $dept['id'] ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($dept['name']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
            <button type="submit" class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                Filter
            </button>
        </form>
    </div>

    <!-- Employee Grid -->
    <?php if (empty($employees)): ?>
        <div class="text-center py-12">
            <i class="fas fa-users text-gray-400 text-5xl mb-4"></i>
            <h3 class="text-lg font-medium text-gray-900 mb-2">No employees found</h3>
            <p class="text-gray-600">
                <?php echo ($search || $department_filter) ? 'Try adjusting your search criteria' : 'Get started by adding your first employee'; ?>
            </p>
        </div>
    <?php else: ?>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <?php foreach ($employees as $employee): ?>
                <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                    <!-- Profile Picture -->
                    <div class="flex items-center mb-4">
                        <div class="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <?php if ($employee['profile_picture_url']): ?>
                                <img src="<?php echo htmlspecialchars($employee['profile_picture_url']); ?>" alt="" class="h-12 w-12 rounded-full object-cover">
                            <?php else: ?>
                                <i class="fas fa-user text-blue-600"></i>
                            <?php endif; ?>
                        </div>
                        <div class="ml-3 flex-1">
                            <h3 class="text-lg font-semibold text-gray-900">
                                <?php echo htmlspecialchars($employee['first_name'] . ' ' . $employee['last_name']); ?>
                            </h3>
                            <p class="text-sm text-gray-600"><?php echo htmlspecialchars($employee['department_name']); ?></p>
                        </div>
                        <?php if (isAdmin()): ?>
                            <div class="flex gap-1">
                                <button onclick="editEmployee(<?php echo $employee['id']; ?>)" class="p-2 text-gray-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="deleteEmployee(<?php echo $employee['id']; ?>, '<?php echo htmlspecialchars($employee['first_name'] . ' ' . $employee['last_name']); ?>')" class="p-2 text-gray-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        <?php endif; ?>
                    </div>

                    <!-- Employee Details -->
                    <div class="space-y-3">
                        <div class="flex items-center text-sm text-gray-600">
                            <i class="fas fa-briefcase mr-2 text-gray-400"></i>
                            <?php echo htmlspecialchars($employee['position']); ?>
                        </div>
                        <div class="flex items-center text-sm text-gray-600">
                            <i class="fas fa-envelope mr-2 text-gray-400"></i>
                            <?php echo htmlspecialchars($employee['email']); ?>
                        </div>
                        <?php if ($employee['phone']): ?>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-phone mr-2 text-gray-400"></i>
                                <?php echo htmlspecialchars($employee['phone']); ?>
                            </div>
                        <?php endif; ?>
                        <?php if ($employee['salary']): ?>
                            <div class="flex items-center text-sm text-gray-600">
                                <i class="fas fa-dollar-sign mr-2 text-gray-400"></i>
                                $<?php echo number_format($employee['salary']); ?>/year
                            </div>
                        <?php endif; ?>
                        <div class="flex items-center text-sm text-gray-600">
                            <i class="fas fa-calendar mr-2 text-gray-400"></i>
                            Hired <?php echo date('M j, Y', strtotime($employee['hire_date'])); ?>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

<!-- Employee Modal -->
<?php if (isAdmin()): ?>
    <?php include 'modals/employee_modal.php'; ?>
<?php endif; ?>