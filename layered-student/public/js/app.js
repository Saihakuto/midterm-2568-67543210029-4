// public/js/app.js

// Global state
let currentStatusFilter = null;
let currentMajorFilter = null;

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadStudents();
});

function setupEventListeners() {
    // Modal buttons
    document.getElementById('add-btn').addEventListener('click', showAddModal);
    document.getElementById('cancel-btn').addEventListener('click', closeModal);
    document.getElementById('gpa-close').addEventListener('click', closeGPAModal);
    document.getElementById('gpa-cancel').addEventListener('click', closeGPAModal);
    document.getElementById('status-close').addEventListener('click', closeStatusModal);
    document.getElementById('status-cancel').addEventListener('click', closeStatusModal);

    // Forms
    document.getElementById('student-form').addEventListener('submit', handleSubmit);
    document.getElementById('gpa-form').addEventListener('submit', handleGPASubmit);
    document.getElementById('status-form').addEventListener('submit', handleStatusSubmit);

    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentStatusFilter = e.target.dataset.filter === 'all' ? null : e.target.dataset.filter;
            loadStudents();
        });
    });
}

// 🌐 เรียกใช้ api.js เพื่อดึงข้อมูล
async function loadStudents() {
    try {
        document.getElementById('loading').style.display = 'block';
        const data = await api.getAllStudents(currentMajorFilter, currentStatusFilter);
        
        renderStudentList(data.students);
        updateStatisticsUI(data.statistics);
        
        document.getElementById('loading').style.display = 'none';
    } catch (error) {
        alert('Error: ' + error.message);
    }
}

function renderStudentList(students) {
    const container = document.getElementById('student-list');
    if (students.length === 0) {
        container.innerHTML = '<div class="no-students">🎓 No students found</div>';
        return;
    }

    container.innerHTML = students.map(student => `
        <div class="student-card">
            <div class="student-header">
                <div>
                    <h3>${student.first_name} ${student.last_name}</h3>
                    <span class="student-code">🆔 ${student.student_code}</span>
                </div>
                <span class="status-badge status-${student.status}">${student.status.toUpperCase()}</span>
            </div>
            <div class="detail-row">
                <span>📚 Major:</span> <strong>${student.major}</strong>
            </div>
            <div class="detail-row">
                <span>📊 GPA:</span> <strong>${student.gpa.toFixed(2)}</strong>
            </div>
            <div class="actions">
                <button class="btn btn-info" onclick="showGPAModal(${student.id}, ${student.gpa})">GPA</button>
                <button class="btn btn-warning" onclick="showStatusModal(${student.id}, '${student.status}')">Status</button>
                <button class="btn btn-secondary" onclick="prepareEdit(${student.id})">Edit</button>
                <button class="btn btn-danger" onclick="handleDelete(${student.id}, '${student.status}')">Delete</button>
            </div>
        </div>
    `).join('');
}

function updateStatisticsUI(stats) {
    document.getElementById('stat-active').textContent = stats.active;
    document.getElementById('stat-graduated').textContent = stats.graduated;
    document.getElementById('stat-suspended').textContent = stats.suspended;
    document.getElementById('stat-total').textContent = stats.total;
    document.getElementById('stat-gpa').textContent = stats.averageGPA;
}

// ➕ Create / Update Logic
async function handleSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('student-id').value;
    const data = {
        student_code: document.getElementById('student_code').value,
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value,
        email: document.getElementById('email').value,
        major: document.getElementById('major').value
    };

    try {
        if (id) await api.updateStudent(id, data);
        else await api.createStudent(data);
        
        alert('Success!');
        closeModal();
        loadStudents();
    } catch (error) { alert(error.message); }
}

// ❌ Delete Logic
async function handleDelete(id, status) {
    if (status === 'active') return alert('Cannot delete active student!');
    if (!confirm('Are you sure?')) return;
    
    try {
        await api.deleteStudent(id);
        loadStudents();
    } catch (error) { alert(error.message); }
}

// Modal Helpers (GPA/Status)
function showAddModal() { document.getElementById('student-modal').style.display = 'flex'; }
function closeModal() { document.getElementById('student-modal').style.display = 'none'; }
function showGPAModal(id, gpa) { 
    document.getElementById('gpa-student-id').value = id;
    document.getElementById('gpa').value = gpa;
    document.getElementById('gpa-modal').style.display = 'flex';
}
function closeGPAModal() { document.getElementById('gpa-modal').style.display = 'none'; }

async function handleGPASubmit(e) {
    e.preventDefault();
    const id = document.getElementById('gpa-student-id').value;
    const gpa = document.getElementById('gpa').value;
    try {
        await api.updateGPA(id, gpa);
        closeGPAModal();
        loadStudents();
    } catch (error) { alert(error.message); }
}

function showStatusModal(id, status) {
    document.getElementById('status-student-id').value = id;
    document.getElementById('status').value = status;
    document.getElementById('status-modal').style.display = 'flex';
}
function closeStatusModal() { document.getElementById('status-modal').style.display = 'none'; }

async function handleStatusSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('status-student-id').value;
    const status = document.getElementById('status').value;
    try {
        await api.updateStatus(id, status);
        closeStatusModal();
        loadStudents();
    } catch (error) { alert(error.message); }
}

async function prepareEdit(id) {
    const student = await api.getStudentById(id);
    document.getElementById('student-id').value = student.id;
    document.getElementById('student_code').value = student.student_code;
    document.getElementById('first_name').value = student.first_name;
    document.getElementById('last_name').value = student.last_name;
    document.getElementById('email').value = student.email;
    document.getElementById('major').value = student.major;
    showAddModal();
}