# Mama Njeri Kitchen

Responsive one-page restaurant website built with HTML, CSS, JavaScript, PHP and MySQL.

## Structure
- `html/` page markup (`index.html`)
- `css/` styles
- `javascript/` form validation, mobile menu
- `php/` reservation handler + DB config
- `database/` `schema.sql`
- `images/` pictures

## Run locally (XAMPP)
1. Copy this folder to `C:\xampp\htdocs\Mama-Njeri-Kitchen`.
2. Start **Apache** and **MySQL** in the XAMPP Control Panel.
3. Open http://localhost/phpmyadmin, go to **Import**, choose `database/schema.sql`, click Go.
4. Visit http://localhost/Mama-Njeri-Kitchen/
5. Submit a reservation, then check the `reservations` table in phpMyAdmin.
