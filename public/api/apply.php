<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');
header('X-Content-Type-Options: nosniff');

function respond(int $statusCode, bool $ok, string $message): void
{
    http_response_code($statusCode);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function sanitizeHeaderText(string $value): string
{
    $cleaned = str_replace(["\r", "\n", "\0"], ' ', $value);
    return trim((string) preg_replace('/\s+/', ' ', $cleaned));
}

function textLength(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($method !== 'POST') {
    respond(405, false, 'Method not allowed.');
}

$rawBody = file_get_contents('php://input');
$payload = null;
if (is_string($rawBody) && trim($rawBody) !== '') {
    $decoded = json_decode($rawBody, true);
    if (is_array($decoded)) {
        $payload = $decoded;
    }
}
if ($payload === null && !empty($_POST)) {
    $payload = $_POST;
}
if (!is_array($payload)) {
    respond(400, false, 'Invalid application payload.');
}

// Honeypot check: ignore automated bot submissions silently
$honeypot = trim((string) ($payload['website'] ?? ''));
if ($honeypot !== '') {
    respond(200, true, 'Application received.');
}

$name = sanitizeHeaderText((string) ($payload['name'] ?? ''));
$phoneRaw = (string) ($payload['phone'] ?? '');
$phone = (string) preg_replace('/[^0-9]/', '', $phoneRaw);
$email = sanitizeHeaderText((string) ($payload['email'] ?? ''));
$course = sanitizeHeaderText((string) ($payload['course'] ?? ''));

if (textLength($name) < 2 || textLength($name) > 120) {
    respond(422, false, 'Please enter your full name.');
}

if (preg_match('/^[0-9]{10}$/', $phone) !== 1) {
    respond(422, false, 'Please enter a valid 10-digit phone number.');
}

if (textLength($email) > 160 || filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, false, 'Please enter a valid email address.');
}

if ($course === '' || textLength($course) > 160) {
    respond(422, false, 'Please select a course of interest.');
}

$toAddress = 'admission@swaminarayanuniversity.ac.in';
$fromAddress = 'noreply@swaminarayanuniversity.ac.in';

try {
    $submittedAt = (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A T');
} catch (Throwable $e) {
    $submittedAt = gmdate('d M Y, H:i') . ' UTC';
}

$subjectPlain = "[Admissions 2026] New Application - {$course} ({$name})";
$encodedSubject = '=?UTF-8?B?' . base64_encode($subjectPlain) . '?=';
$encodedReplyName = '=?UTF-8?B?' . base64_encode($name) . '?=';

$safeName = htmlspecialchars($name, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safePhone = htmlspecialchars($phone, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeCourse = htmlspecialchars($course, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$safeTime = htmlspecialchars($submittedAt, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');

$plainBody = "Swaminarayan University - Admissions 2026 Inquiry\n"
    . "==================================================\n"
    . "Full Name : {$name}\n"
    . "Phone     : +91 {$phone}\n"
    . "Email     : {$email}\n"
    . "Course    : {$course}\n"
    . "Submitted : {$submittedAt}\n"
    . "Source    : https://applynow.swaminarayanuniversity.ac.in/\n\n"
    . "Reply to this email to contact the applicant directly.\n";

$htmlBody = <<<HTML
<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#faf6ee;font-family:Arial,Helvetica,sans-serif;color:#1b2035;">
    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e6decb;">
      <tr>
        <td style="background:#0a1230;padding:22px 26px;border-bottom:3px solid #d4a13f;">
          <div style="font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#e9c876;font-weight:700;">Swaminarayan University · Admissions 2026</div>
          <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#ffffff;font-weight:700;">New Student Application Inquiry</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 26px;">
          <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;width:140px;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#565b74;font-weight:700;">Full Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:15px;font-weight:700;color:#0a1230;">{$safeName}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#565b74;font-weight:700;">Phone</td>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:15px;"><a href="tel:+91{$safePhone}" style="color:#182869;font-weight:600;text-decoration:none;">+91 {$safePhone}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#565b74;font-weight:700;">Email</td>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:15px;"><a href="mailto:{$safeEmail}" style="color:#182869;font-weight:600;text-decoration:none;">{$safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#565b74;font-weight:700;">Course</td>
              <td style="padding:10px 0;border-bottom:1px solid #eee7d8;font-size:15px;font-weight:600;color:#0a1230;">{$safeCourse}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:#565b74;font-weight:700;">Submitted</td>
              <td style="padding:10px 0;font-size:14px;color:#565b74;">{$safeTime}</td>
            </tr>
          </table>
          <p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#565b74;">
            Submitted from <a href="https://applynow.swaminarayanuniversity.ac.in/" style="color:#182869;">applynow.swaminarayanuniversity.ac.in</a>. Use <strong>Reply</strong> to respond directly to {$safeName}.
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>
HTML;

$boundary = '=_SU_Apply_' . bin2hex(random_bytes(12));

$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    "From: Swaminarayan University Admissions <{$fromAddress}>",
    "Reply-To: {$encodedReplyName} <{$email}>",
    "Content-Type: multipart/alternative; boundary=\"{$boundary}\"",
    'X-Mailer: SwaminarayanUniversity-ApplyNow/1.0'
]);

$body = "--{$boundary}\r\n"
    . "Content-Type: text/plain; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($plainBody)) . "\r\n"
    . "--{$boundary}\r\n"
    . "Content-Type: text/html; charset=UTF-8\r\n"
    . "Content-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($htmlBody)) . "\r\n"
    . "--{$boundary}--\r\n";

$sent = @mail($toAddress, $encodedSubject, $body, $headers, "-f{$fromAddress}");
if (!$sent) {
    $sent = @mail($toAddress, $encodedSubject, $body, $headers);
}

if (!$sent) {
    respond(500, false, 'Unable to submit your application right now. Please try again or call +91 63576 75561.');
}

respond(200, true, 'Application submitted successfully.');
