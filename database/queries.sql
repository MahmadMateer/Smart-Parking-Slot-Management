
USE smart_parking;

-- 1. Display all parking slots
SELECT * FROM parking_slots;

-- 2. Display available parking slots
SELECT *
FROM parking_slots
WHERE status = 'Available';

-- 3. Count available parking slots
SELECT COUNT(*) AS available_slots
FROM parking_slots
WHERE status = 'Available';

-- 4. Display all users
SELECT user_id, full_name, email, phone
FROM users;

-- 5. Display parking records with slot details
SELECT
    pr.record_id,
    pr.vehicle_number,
    pr.owner_name,
    ps.slot_number,
    ps.floor_number,
    pr.entry_time,
    pr.exit_time
FROM parking_records pr
JOIN parking_slots ps
ON pr.slot_id = ps.slot_id;

-- 6. Display currently active parking records
SELECT *
FROM parking_records
WHERE exit_time IS NULL;
