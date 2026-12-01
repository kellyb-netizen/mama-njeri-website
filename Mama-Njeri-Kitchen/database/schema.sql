-- Run in phpMyAdmin (http://localhost/phpmyadmin) or: mysql -u root < database/schema.sql
CREATE DATABASE IF NOT EXISTS mama_njeri_kitchen CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mama_njeri_kitchen;

CREATE TABLE IF NOT EXISTS reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  guests TINYINT UNSIGNED NOT NULL,
  message TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
