<!-- Department Modal -->
<div id="departmentModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 hidden">
    <div class="bg-white rounded-lg max-w-md w-full">
        <!-- Header -->
        <div class="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 id="departmentModalTitle" class="text-xl font-semibold text-gray-900">Add New Department</h2>
            <button onclick="closeDepartmentModal()" class="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                <i class="fas fa-times"></i>
            </button>
        </div>

        <!-- Form -->
        <form id="departmentForm" class="p-6 space-y-4">
            <input type="hidden" id="departmentId" name="id">
            
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Department Name *</label>
                <input
                    type="text"
                    id="department_name"
                    name="name"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter department name"
                >
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                    id="department_description"
                    name="description"
                    rows="3"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter department description (optional)"
                ></textarea>
            </div>

            <!-- Actions -->
            <div class="flex justify-end space-x-3 pt-4">
                <button
                    type="button"
                    onclick="closeDepartmentModal()"
                    class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    id="departmentSubmitBtn"
                    class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                >
                    <i class="fas fa-save mr-2"></i>
                    <span id="departmentSubmitText">Add Department</span>
                </button>
            </div>
        </form>
    </div>
</div>