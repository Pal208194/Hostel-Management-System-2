-- ===================================================================
-- Hostelly - Hostel Management System
-- MySQL schema (wire this to your own Node/PHP/Express backend later)
-- ===================================================================

CREATE DATABASE IF NOT EXISTS hostelly
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE hostelly;

-- ------------------------------------------------------------------
-- Users / authentication (admin + student roles)
-- Store only password HASHES, never plaintext.
-- ------------------------------------------------------------------
CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120)  NOT NULL,
  email         VARCHAR(160)  NOT NULL UNIQUE,
  password_hash VARCHAR(255)  NOT NULL,
  role          ENUM('admin','student') NOT NULL DEFAULT 'student',
  resident_id   INT NULL,               -- links a student login to a resident
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Rooms
-- ------------------------------------------------------------------
CREATE TABLE rooms (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  number        VARCHAR(20)  NOT NULL UNIQUE,
  block         VARCHAR(10)  NOT NULL,
  floor         INT          NOT NULL,
  type          ENUM('Single','Double','Triple','Dormitory') NOT NULL,
  capacity      INT          NOT NULL,
  monthly_rent  DECIMAL(10,2) NOT NULL,
  status        ENUM('available','partial','full','maintenance') NOT NULL DEFAULT 'available',
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Residents / students
-- ------------------------------------------------------------------
CREATE TABLE residents (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  name           VARCHAR(120) NOT NULL,
  email          VARCHAR(160) NOT NULL UNIQUE,
  phone          VARCHAR(30),
  gender         ENUM('Male','Female') NOT NULL,
  course         VARCHAR(120),
  year           INT,
  room_id        INT NULL,
  guardian       VARCHAR(120),
  guardian_phone VARCHAR(30),
  check_in       DATE,
  status         ENUM('active','checked-out','pending') NOT NULL DEFAULT 'pending',
  created_at     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_resident_room FOREIGN KEY (room_id)
    REFERENCES rooms(id) ON DELETE SET NULL
) ENGINE=InnoDB;

ALTER TABLE users
  ADD CONSTRAINT fk_user_resident FOREIGN KEY (resident_id)
  REFERENCES residents(id) ON DELETE SET NULL;

-- ------------------------------------------------------------------
-- Fees / payments
-- ------------------------------------------------------------------
CREATE TABLE fees (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  resident_id  INT NOT NULL,
  period       VARCHAR(20) NOT NULL,        -- e.g. 'May 2026'
  amount       DECIMAL(10,2) NOT NULL,
  due_date     DATE NOT NULL,
  paid_date    DATE NULL,
  method       ENUM('Card','UPI','Bank Transfer','Cash') NULL,
  status       ENUM('paid','pending','overdue') NOT NULL DEFAULT 'pending',
  CONSTRAINT fk_fee_resident FOREIGN KEY (resident_id)
    REFERENCES residents(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Complaints / maintenance
-- ------------------------------------------------------------------
CREATE TABLE complaints (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  resident_id  INT NOT NULL,
  room_id      INT NULL,
  category     ENUM('Electrical','Plumbing','Furniture','Cleaning','Internet','Other') NOT NULL,
  title        VARCHAR(160) NOT NULL,
  description  TEXT,
  priority     ENUM('low','medium','high') NOT NULL DEFAULT 'medium',
  status       ENUM('open','in-progress','resolved') NOT NULL DEFAULT 'open',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolved_at  TIMESTAMP NULL,
  CONSTRAINT fk_complaint_resident FOREIGN KEY (resident_id)
    REFERENCES residents(id) ON DELETE CASCADE,
  CONSTRAINT fk_complaint_room FOREIGN KEY (room_id)
    REFERENCES rooms(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Visitors
-- ------------------------------------------------------------------
CREATE TABLE visitors (
  id                    INT AUTO_INCREMENT PRIMARY KEY,
  name                  VARCHAR(120) NOT NULL,
  visiting_resident_id  INT NOT NULL,
  relation              VARCHAR(60),
  phone                 VARCHAR(30),
  purpose               VARCHAR(200),
  check_in              DATETIME NOT NULL,
  check_out             DATETIME NULL,
  CONSTRAINT fk_visitor_resident FOREIGN KEY (visiting_resident_id)
    REFERENCES residents(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Attendance
-- ------------------------------------------------------------------
CREATE TABLE attendance (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  resident_id  INT NOT NULL,
  date         DATE NOT NULL,
  status       ENUM('present','absent','on-leave') NOT NULL DEFAULT 'present',
  UNIQUE KEY uniq_resident_date (resident_id, date),
  CONSTRAINT fk_attendance_resident FOREIGN KEY (resident_id)
    REFERENCES residents(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ------------------------------------------------------------------
-- Helpful indexes
-- ------------------------------------------------------------------
CREATE INDEX idx_residents_room   ON residents(room_id);
CREATE INDEX idx_fees_status      ON fees(status);
CREATE INDEX idx_complaints_stat  ON complaints(status);
CREATE INDEX idx_attendance_date  ON attendance(date);
