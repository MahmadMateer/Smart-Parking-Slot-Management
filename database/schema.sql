
CREATE DATABASE IF NOT EXISTS smart_parking;
USE smart_parking;

-- Table 1: Parking slots
CREATE TABLE IF NOT EXISTS parking_slots (
    slot_id INT AUTO_INCREMENT PRIMARY KEY,
    slot_number VARCHAR(10) NOT NULL UNIQUE,
    floor_number INT NOT NULL,
    slot_type VARCHAR(30),
    status VARCHAR(20) DEFAULT 'Available'
);

-- Table 2: Users
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15),
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table 3: Parking records
CREATE TABLE IF NOT EXISTS parking_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    slot_id INT NOT NULL,
    vehicle_number VARCHAR(20) NOT NULL,
    owner_name VARCHAR(100) NOT NULL,
    entry_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    exit_time TIMESTAMP NULL,
    FOREIGN KEY (slot_id) REFERENCES parking_slots(slot_id)
);
