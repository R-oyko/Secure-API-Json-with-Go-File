-- Fresh database setup for Session 12 & 13 (db_school).
-- If you ALREADY have db_school and an old `students` table from Session 11,
-- use the Session 12 ALTER TABLE script instead (commented at the bottom).

CREATE DATABASE IF NOT EXISTS db_school CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE db_school;

-- 1. Table for majors
CREATE TABLE IF NOT EXISTS majors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

INSERT IGNORE INTO majors (name) VALUES
('Informatics'), ('Information Systems'), ('Computer Science');

-- 2. Table for students with foreign key to majors
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nim VARCHAR(20) NOT NULL,
    name VARCHAR(100) NOT NULL,
    major_id INT NOT NULL,
    CONSTRAINT fk_students_major
        FOREIGN KEY (major_id) REFERENCES majors(id)
        ON DELETE RESTRICT
);

-- 3. Sample students (run on fresh table)
INSERT INTO students (nim, name, major_id) VALUES
('2301001', 'Andi Pratama', 1),
('2301002', 'Siti Rahma', 2),
('2301003', 'Budi Santoso', 1),
('2301004', 'Dewi Lestari', 3);

-- 4. Table for user accounts
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'staff') NOT NULL DEFAULT 'staff'
);

-- ============================================================================
-- ALTERNATIVE (if you already had `students` with text column `major`):
--   TRUNCATE TABLE students;
--   ALTER TABLE students DROP COLUMN major;
--   ALTER TABLE students ADD major_id INT NOT NULL;
--   ALTER TABLE students
--       ADD CONSTRAINT fk_students_major
--       FOREIGN KEY (major_id) REFERENCES majors(id)
--       ON DELETE RESTRICT;
-- ============================================================================
