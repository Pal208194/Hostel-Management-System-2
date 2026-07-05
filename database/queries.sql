-- ===================================================================
-- Hostelly - Example queries to power the dashboard.
-- Use parameterized queries (?) in your backend to avoid SQL injection.
-- ===================================================================

-- Dashboard: occupancy summary
SELECT
  SUM(capacity)                              AS total_beds,
  SUM(occupied.cnt)                          AS occupied_beds,
  SUM(capacity) - SUM(occupied.cnt)          AS free_beds
FROM rooms r
LEFT JOIN (
  SELECT room_id, COUNT(*) AS cnt
  FROM residents
  WHERE status = 'active'
  GROUP BY room_id
) occupied ON occupied.room_id = r.id;

-- Dashboard: revenue collected this period vs pending
SELECT
  SUM(CASE WHEN status = 'paid'    THEN amount ELSE 0 END) AS collected,
  SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) AS pending,
  SUM(CASE WHEN status = 'overdue' THEN amount ELSE 0 END) AS overdue
FROM fees
WHERE period = ?;

-- Rooms with live occupancy count
SELECT r.*, COUNT(res.id) AS occupied
FROM rooms r
LEFT JOIN residents res
  ON res.room_id = r.id AND res.status = 'active'
GROUP BY r.id
ORDER BY r.number;

-- Allocate a resident to a room
UPDATE residents SET room_id = ?, status = 'active' WHERE id = ?;

-- Residents with room number
SELECT res.*, rm.number AS room_number
FROM residents res
LEFT JOIN rooms rm ON rm.id = res.room_id
ORDER BY res.name;

-- Fees for a single student (student portal)
SELECT f.*
FROM fees f
WHERE f.resident_id = ?
ORDER BY f.due_date DESC;

-- Mark a fee as paid
UPDATE fees
SET status = 'paid', paid_date = CURDATE(), method = ?
WHERE id = ?;

-- Open complaints ordered by priority
SELECT c.*, res.name AS resident_name, rm.number AS room_number
FROM complaints c
JOIN residents res ON res.id = c.resident_id
LEFT JOIN rooms rm ON rm.id = c.room_id
WHERE c.status <> 'resolved'
ORDER BY FIELD(c.priority,'high','medium','low'), c.created_at;

-- Resolve a complaint
UPDATE complaints
SET status = 'resolved', resolved_at = NOW()
WHERE id = ?;

-- Visitors currently inside (not checked out)
SELECT v.*, res.name AS resident_name
FROM visitors v
JOIN residents res ON res.id = v.visiting_resident_id
WHERE v.check_out IS NULL
ORDER BY v.check_in DESC;

-- Today's attendance summary
SELECT status, COUNT(*) AS count
FROM attendance
WHERE date = CURDATE()
GROUP BY status;

-- Authenticate a user (verify password_hash in your backend, not in SQL)
SELECT id, name, email, role, resident_id, password_hash
FROM users
WHERE email = ?;
