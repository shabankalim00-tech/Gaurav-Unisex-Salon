<?php
/**
 * Database Configuration File for Hostinger
 * Domain: gauravunisexsalon.com
 */

define('DB_SERVER', 'localhost');
define('DB_USERNAME', 'u791183977_usr_iBJZ4Gmz');
define('DB_NAME', 'u791183977_db_iBJZ4Gmz');

// Connect to MySQL database
$conn = @mysqli_connect(DB_SERVER, DB_USERNAME, '', DB_NAME);

// Site settings
$site_url = 'https://gauravunisexsalon.com';
?>
