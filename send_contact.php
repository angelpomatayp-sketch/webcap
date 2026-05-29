<?php
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'message' => 'Método no permitido.']);
    exit;
}

function clean_text(string $value): string
{
    $value = trim($value);
    $value = preg_replace('/[\x00-\x1F\x7F]/u', ' ', $value) ?? '';
    return preg_replace('/\s+/u', ' ', $value) ?? '';
}

function clean_message(string $value): string
{
    $value = trim($value);
    $value = str_replace(["\r\n", "\r"], "\n", $value);
    return preg_replace('/[^\P{C}\n\t]/u', '', $value) ?? '';
}

$honeypot = $_POST['website'] ?? '';
if ($honeypot !== '') {
    echo json_encode(['ok' => true, 'message' => 'Mensaje enviado correctamente.']);
    exit;
}

$name = clean_text((string)($_POST['name'] ?? ''));
$email = clean_text((string)($_POST['email'] ?? ''));
$subject = clean_text((string)($_POST['subject'] ?? ''));
$message = clean_message((string)($_POST['message'] ?? ''));

if ($name === '' || $email === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Complete los campos obligatorios.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'Ingrese un correo electrónico válido.']);
    exit;
}

if (mb_strlen($name) > 120 || mb_strlen($email) > 180 || mb_strlen($subject) > 160 || mb_strlen($message) > 4000) {
    http_response_code(422);
    echo json_encode(['ok' => false, 'message' => 'El mensaje excede la longitud permitida.']);
    exit;
}

$to = 'contacto@pacifico.pe';
$safeSubject = $subject !== '' ? $subject : 'Nuevo mensaje desde pacifico.pe';
$mailSubject = 'Contacto web: ' . $safeSubject;

$body = "Nuevo mensaje enviado desde el formulario web.\n\n";
$body .= "Nombre: {$name}\n";
$body .= "Correo: {$email}\n";
$body .= "Asunto: {$safeSubject}\n\n";
$body .= "Mensaje:\n{$message}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: Sitio web Pacifico <no-reply@pacifico.pe>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'X-Mailer: PHP/' . phpversion(),
];

$sent = @mail($to, mb_encode_mimeheader($mailSubject, 'UTF-8'), $body, implode("\r\n", $headers));

if (!$sent) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'message' => 'No se pudo enviar el mensaje. Inténtelo nuevamente.']);
    exit;
}

echo json_encode(['ok' => true, 'message' => 'Mensaje enviado correctamente.']);
