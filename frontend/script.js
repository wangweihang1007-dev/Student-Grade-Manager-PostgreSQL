const API_BASE = 'http://localhost:3000/api';

// --- 通用工具函数 ---

async function apiFetch(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: { 'Content-Type': 'application/json' }
    };
    if (body) options.body = JSON.stringify(body);

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, options);
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || result.message || '请求失败');
        return result;
    } catch (err) {
        alert(`错误: ${err.message}`);
        console.error(err);
        return null;
    }
}

function renderTable(data) {
    const head = document.getElementById('table-head');
    const body = document.getElementById('table-body');
    const count = document.getElementById('data-count');

    // 清空
    head.innerHTML = '';
    body.innerHTML = '';

    if (!data || data.length === 0) {
        head.innerHTML = '<th>无数据</th>';
        count.innerText = '0';
        return;
    }

    // 渲染表头 (提取 Key)
    const columns = Object.keys(data[0]);
    columns.forEach(col => {
        const th = document.createElement('th');
        th.innerText = translateColumn(col);
        head.appendChild(th);
    });

    // 渲染表体
    data.forEach(row => {
        const tr = document.createElement('tr');
        columns.forEach(col => {
            const td = document.createElement('td');
            td.innerText = row[col] === null ? '-' : row[col];
            tr.appendChild(td);
        });
        body.appendChild(tr);
    });

    count.innerText = data.length;
}

function translateColumn(key) {
    const map = {
        'student_id': '学号',
        'name': '姓名',
        'gender': '性别',
        'major': '专业',
        'class_name': '班级',
        'course_id': '课程编号',
        'course_name': '课程名称',
        'score': '成绩',
        'average_score': '平均成绩',
        'max_score': '最高分',
        'min_score': '最低分'
    };
    return map[key] || key;
}

function clearTable() {
    renderTable([]);
}

// --- 模块功能实现 ---

// 模块 1: 连接测试
async function testConnection() {
    const statusEl = document.getElementById('db-status');
    statusEl.innerText = '正在连接...';
    
    const result = await apiFetch('/test-connection');
    if (result && result.status === 'success') {
        statusEl.innerText = '连接成功';
        statusEl.className = 'connected';
    } else {
        statusEl.innerText = '连接失败';
        statusEl.className = 'error';
    }
}

// 模块 2: 查询学生
async function fetchAllStudents() {
    const data = await apiFetch('/students/search');
    if (data) renderTable(data);
}

async function searchBy(type) {
    const name = document.getElementById('search-name').value;
    const major = document.getElementById('search-major').value;
    const sid = document.getElementById('search-sid').value;
    
    let query = '';
    if (type === 'name') query = `name=${encodeURIComponent(name)}`;
    if (type === 'major') query = `major=${encodeURIComponent(major)}`;
    if (type === 'sid') query = `student_id=${encodeURIComponent(sid)}`;

    const data = await apiFetch(`/students/search?${query}`);
    if (data) renderTable(data);
}

// 模块 3: 录入
async function addGrade() {
    const student_id = document.getElementById('add-sid').value;
    const course_id = document.getElementById('add-cid').value;
    const score = document.getElementById('add-score').value;

    const result = await apiFetch('/grades', 'POST', { student_id, course_id, score: parseFloat(score) });
    if (result) {
        alert('录入成功！');
        fetchGradeDetails(); // 刷新表格
    }
}

// 模块 4: 修改
async function updateGrade() {
    const student_id = document.getElementById('edit-sid').value;
    const course_id = document.getElementById('edit-cid').value;
    const score = document.getElementById('edit-score').value;

    const result = await apiFetch('/grades', 'PUT', { student_id, course_id, score: parseFloat(score) });
    if (result) {
        alert('修改成功！');
        fetchGradeDetails();
    }
}

// 模块 5: 删除
async function deleteGrade() {
    const student_id = document.getElementById('del-sid').value;
    const course_id = document.getElementById('del-cid').value;

    if (!confirm('确定要删除该成绩记录吗？')) return;

    const result = await apiFetch('/grades', 'DELETE', { student_id, course_id });
    if (result) {
        alert('删除成功！');
        fetchGradeDetails();
    }
}

// 模块 6: 明细
async function fetchGradeDetails() {
    const data = await apiFetch('/students/details');
    if (data) renderTable(data);
}

// 模块 7: 统计
async function fetchStats(type) {
    const data = await apiFetch(`/stats/${type}`);
    if (data) renderTable(data);
}

// 模块 8 & 9: 筛选
async function fetchFiltered(type) {
    const data = await apiFetch(`/students/${type}`);
    if (data) renderTable(data);
}

// 查询所有课程
async function fetchAllCourses() {
    const data = await apiFetch('/courses');
    if (data) renderTable(data);
}

// 页面加载默认状态
window.onload = () => {
    console.log('系统已就绪');
};
