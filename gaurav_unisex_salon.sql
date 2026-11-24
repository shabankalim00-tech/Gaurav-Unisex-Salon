-- phpMyAdmin SQL Dump
-- Hostinger MySQL Database Export
-- Database: `gaurav_unisex_salon`
-- Generation Time: Nov 24, 2026
-- Compatible with: MySQL 5.7+, MySQL 8.0+, MariaDB 10.3+

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+05:30";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- --------------------------------------------------------
-- Table structure for table `salon_settings`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `salon_settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `setting_key` varchar(100) NOT NULL,
  `setting_value` text NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `setting_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `salon_settings` (`setting_key`, `setting_value`) VALUES
('salon_name', 'Gaurav Unisex Salon'),
('tagline', 'The Art of Bespoke Luxury Grooming & Transformations'),
('founder_name', 'Gaurav Salodiya'),
('phone', '+91 98713 19943'),
('whatsapp_number', '919871319943'),
('email', 'appointments@gauravunisexsalon.com'),
('address', 'Deep Plaza, SHOP NO 102, PLOT NO-8, Sector 6 Dwarka, near Puffs \'N\' Cakes, Dwarka, New Delhi, Delhi 110075'),
('opening_hours', 'Monday – Sunday: 10:00 AM – 08:00 PM'),
('google_rating', '4.8'),
('total_reviews', '1033'),
('website_domain', 'https://gauravunisexsalon.com')
ON DUPLICATE KEY UPDATE `setting_value`=VALUES(`setting_value`);

-- --------------------------------------------------------
-- Table structure for table `service_categories`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `service_categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(50) NOT NULL,
  `name` varchar(100) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `service_categories` (`slug`, `name`) VALUES
('styling', 'Styling & Haircuts'),
('color', 'Hair Color & Highlights'),
('treatments', 'Keratin, Botox & Nanoplastia'),
('spa', 'Hair Spa & Massage'),
('facials', 'Facials & Clean Up'),
('mani-pedi', 'Manicure & Pedicure'),
('waxing-threading', 'Waxing & Thread Work'),
('bleach-dtan', 'Bleach & D-Tan')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- --------------------------------------------------------
-- Table structure for table `services`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `services` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_slug` varchar(50) NOT NULL,
  `name` varchar(150) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `is_featured` tinyint(1) DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `services` (`category_slug`, `name`, `price`, `is_featured`) VALUES
('styling', 'Gaurav\'s Haircut', 800.00, 1),
('styling', 'Normal Haircut', 500.00, 0),
('styling', 'Baby Haircut', 500.00, 0),
('styling', 'Blow Dry', 300.00, 0),
('styling', 'Pressing', 500.00, 0),
('styling', 'Normal Wash', 300.00, 0),
('styling', 'Treatment Wash', 500.00, 0),
('styling', 'Deep Conditioning Wash', 600.00, 0),
('styling', 'Naturica Deep Conditioning Wash', 1000.00, 0),
('styling', 'Hair Styling', 750.00, 0),
('styling', 'Curls', 850.00, 0),
('color', 'TouchUp (Base Shades)', 950.00, 0),
('color', 'TouchUp (Fusion Shades)', 1050.00, 0),
('color', 'Global Base Shades', 4500.00, 0),
('color', 'Fusion Shades', 5500.00, 0),
('color', 'Highlights (Full Global)', 5500.00, 1),
('color', 'Adv. Technique Color', 6500.00, 0),
('treatments', 'Normal Keratin', 4000.00, 0),
('treatments', 'Adv. Keratin', 5500.00, 0),
('treatments', 'Keratin Shine', 5500.00, 0),
('treatments', 'Kera Smooth', 5500.00, 0),
('treatments', 'Botox Treatment', 5500.00, 1),
('treatments', 'Liquid Glass Nanoplastia', 10000.00, 1),
('treatments', 'Silk Treatment', 10000.00, 0),
('treatments', 'B15 Treatment', 15000.00, 0),
('spa', 'L\'Oréal Hair Spa', 1200.00, 0),
('spa', 'Kérastase Luxury Ritual', 2500.00, 1),
('spa', 'Olaplex Bond Rebuilder', 2200.00, 1),
('facials', 'O3+ Bridal Glow Facial', 3500.00, 1),
('facials', 'Casmara Luxury Gold Mask', 4000.00, 1),
('facials', 'Skin Brightening Cleanup', 1500.00, 0),
('mani-pedi', 'Rica Luxury Pedicure', 1200.00, 0),
('mani-pedi', 'Aroma Spa Manicure', 800.00, 0);

-- --------------------------------------------------------
-- Table structure for table `appointments`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `appointments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `customer_name` varchar(100) NOT NULL,
  `customer_phone` varchar(20) NOT NULL,
  `service_name` varchar(150) NOT NULL,
  `appointment_date` date NOT NULL,
  `time_slot` varchar(30) NOT NULL,
  `notes` text DEFAULT NULL,
  `status` enum('pending','confirmed','completed','cancelled') DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `appointments` (`customer_name`, `customer_phone`, `service_name`, `appointment_date`, `time_slot`, `status`) VALUES
('Pooja Sharma', '+91 98112 34567', 'Gaurav\'s Haircut', '2026-11-25', '11:00 AM', 'confirmed'),
('Rahul Verma', '+91 99998 87766', 'Highlights (Full Global)', '2026-11-25', '02:30 PM', 'confirmed'),
('Ananya Gupta', '+91 97112 23344', 'Liquid Glass Nanoplastia', '2026-11-26', '04:00 PM', 'pending');

-- --------------------------------------------------------
-- Table structure for table `contact_inquiries`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `contact_inquiries` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `email` varchar(100) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for table `testimonials`
-- --------------------------------------------------------

CREATE TABLE IF NOT EXISTS `testimonials` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `client_name` varchar(100) NOT NULL,
  `service` varchar(100) NOT NULL,
  `rating` decimal(2,1) NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `testimonials` (`client_name`, `service`, `rating`, `comment`) VALUES
('Priya Malhotra', 'Gaurav\'s Haircut & Highlights', 5.0, 'Hands down the best salon experience in Delhi! Gaurav took the time to understand exactly the cut and honey highlights I wanted without damaging my fine hair. The ambience with grey & gold decor feels so luxurious.'),
('Rohan Kapoor', 'Executive Fade & Beard Contour', 5.0, 'Gaurav is a true hair architect. The drop fade lineup is razor-sharp and the scalp hydration felt amazing. The salon is pristine and clinical-grade clean.'),
('Simran Kaur', 'Liquid Glass Nanoplastia', 5.0, 'My coarse frizz is completely transformed into mirror-shine glass hair. Zero harsh fumes, 100% smooth. Best hair treatment in Dwarka Sector 6.');

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
