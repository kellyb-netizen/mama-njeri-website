<?php
require __DIR__ . '/config.php';
header('Content-Type: application/json');

function fail(string $msg, int $code = 400): void {
    http_response_code($code);
    echo json_encode(['success' => false, 'message' => $msg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Invalid request method.', 405);

$name    = trim($_POST['name'] ?? '');
$email   = trim($_POST['email'] ?? '');
$phone   = trim($_POST['phone'] ?? '');
$date    = trim($_POST['date'] ?? '');
$time    = trim($_POST['time'] ?? '');
$guests  = (int)($_POST['guests'] ?? 0);
$message = trim($_POST['message'] ?? '');

// Server-side validation (never trust the browser alone)
if (strlen($name) < 2 || strlen($name) > 100)            fail('Please enter your full name.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL))          fail('Please enter a valid email address.');
if (!preg_match('/^\+?[0-9 ]{9,15}$/', $phone))          fail('Please enter a valid phone number.');
$d = DateTime::createFromFormat('Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date)                fail('Please choose a valid date.');
if ($d < new DateTime('today'))                          fail('The date cannot be in the past.');
if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time))   fail('Please choose a valid time.');
if ($guests < 1 || $guests > 20)                         fail('Guests must be between 1 and 20.');
if (strlen($message) > 500)                              fail('Message is too long (max 500 characters).');

mysqli_report(MYSQLI_REPORT_OFF);
$db = @new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
if ($db->connect_errno) fail('Could not connect to the database. Is MySQL running?', 500);

$stmt = $db->prepare('INSERT INTO reservations (full_name,email,phone,reservation_date,reservation_time,guests,message) VALUES (?,?,?,?,?,?,?)');
$stmt->bind_param('sssssis', $name, $email, $phone, $date, $time, $guests, $message);
if (!$stmt->execute()) fail('Could not save your reservation. Please try again.', 500);

echo json_encode(['success' => true, 'message' => "Asante, $name! Your table for $guests on $date at $time is booked."]);
