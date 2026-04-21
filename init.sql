-- 1. 创建数据库 (请在 postgres 默认库下运行，或手动创建)
-- CREATE DATABASE school_db;

-- 2. 切换到 school_db 后并在其中执行以下语句
-- 如果表已存在则删除，注意顺序：先删有外键依赖的成绩表
DROP TABLE IF EXISTS grades;
DROP TABLE IF EXISTS courses;
DROP TABLE IF EXISTS students;

-- 3. 创建学生表 (students)
CREATE TABLE students (
    student_id VARCHAR(20) PRIMARY KEY, -- 学号
    name VARCHAR(50) NOT NULL,          -- 姓名
    gender CHAR(1) CHECK (gender IN ('M', 'F')), -- 性别 (M: 男, F: 女)
    major VARCHAR(100),                 -- 专业
    class_name VARCHAR(50)              -- 班级
);

-- 4. 创建课程表 (courses)
CREATE TABLE courses (
    course_id VARCHAR(20) PRIMARY KEY,  -- 课程编号
    course_name VARCHAR(100) NOT NULL   -- 课程名称
);

-- 5. 创建成绩表 (grades)
CREATE TABLE grades (
    student_id VARCHAR(20) REFERENCES students(student_id) ON DELETE CASCADE,
    course_id VARCHAR(20) REFERENCES courses(course_id) ON DELETE CASCADE,
    score NUMERIC(5, 2),                -- 成绩 (支持 92.5 这种格式)
    PRIMARY KEY (student_id, course_id) -- 联合主键
);

-- 6. 插入测试数据
-- 插入学生数据
INSERT INTO students (student_id, name, gender, major, class_name) VALUES
('1001', '张伟', 'M', 'CS', '2101'),
('1002', '王芳', 'F', 'SE', '2102'),
('1003', '李强', 'M', 'AI', '2101'),
('1004', '赵敏', 'F', 'CS', '2103'),
('1005', '刘洋', 'M', 'SE', '2102');

-- 插入课程数据
INSERT INTO courses (course_id, course_name) VALUES
('C01', 'Data Structures'),
('C02', 'Machine Learning'),
('C03', 'Database Systems');

-- 插入成绩数据
INSERT INTO grades (student_id, course_id, score) VALUES
('1001', 'C01', 85.0),
('1001', 'C02', 92.5),
('1002', 'C01', 58.0), -- 包含一条不及格数据
('1003', 'C03', 95.0), -- 包含一条优秀数据
('1004', 'C02', 88.0);
