
USE smart_parking;

-- Sample parking slots
INSERT IGNORE INTO parking_slots
(slot_number, floor_number, slot_type, status)
VALUES
('A101', 1, 'Car', 'Available'),
('A102', 1, 'Car', 'Available'),
('A103', 1, 'Bike', 'Available'),
('B201', 2, 'Car', 'Available'),
('B202', 2, 'Bike', 'Available');

-- Sample users
INSERT IGNORE INTO users
(full_name, email, phone, password_hash)
VALUES
('Rahul Sharma', 'rahul@example.com', '9876543210', 'sample_hash_1'),
('Priya Kumar', 'priya@example.com', '9876543211', 'sample_hash_2');

-- Sample parking records
INSERT INTO parking_records
(slot_id, vehicle_number, owner_name)
SELECT slot_id, 'KA01AB1234', 'Rahul Sharma'
FROM parking_slots
WHERE slot_number = 'A101'
AND NOT EXISTS (
    SELECT 1 FROM parking_records
    WHERE vehicle_number = 'KA01AB1234'
      AND exit_time IS NULL
);

INSERT INTO parking_records
(slot_id, vehicle_number, owner_name)
SELECT slot_id, 'KA03CD5678', 'Priya Kumar'
FROM parking_slots
WHERE slot_number = 'B201'
AND NOT EXISTS (
    SELECT 1 FROM parking_records
    WHERE vehicle_number = 'KA03CD5678'
      AND exit_time IS NULL
);
