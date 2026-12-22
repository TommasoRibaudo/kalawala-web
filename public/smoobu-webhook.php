<?php
/**
 * Smoobu → PostHog webhook receiver.
 *
 * Smoobu POSTs booking events here; this script forwards them to PostHog.
 *
 * Setup:
 *  1. Set WEBHOOK_SECRET below (any long random string).
 *  2. In Smoobu dashboard → Settings → Webhooks, add:
 *       URL:  https://yourdomain.com/smoobu-webhook.php?secret=YOUR_SECRET
 *       Events: New Reservation, Reservation Modified, Reservation Cancelled
 *  3. Set your PostHog project API key and host below.
 */

// ── Config (values injected at deploy time via smoobu-config.php) ─────────────

require_once __DIR__ . '/smoobu-config.php';

// ── Request validation ────────────────────────────────────────────────────────

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['error' => 'Method not allowed']));
}

// Fail closed. If the deploy ran without SMOOBU_WEBHOOK_SECRET the constant is
// an empty string, and hash_equals('', '') is true: a request with no secret at
// all would be accepted and anyone could write fake bookings into PostHog.
$expected = defined('WEBHOOK_SECRET') ? (string) WEBHOOK_SECRET : '';
if ($expected === '') {
    error_log('[smoobu-webhook] WEBHOOK_SECRET is not set; refusing all requests');
    http_response_code(503);
    exit(json_encode(['error' => 'Not configured']));
}

$secret = $_GET['secret'] ?? '';
if (!is_string($secret) || !hash_equals($expected, $secret)) {
    http_response_code(401);
    exit(json_encode(['error' => 'Unauthorized']));
}

// A booking event is a few KB. Refuse anything that is clearly not one before
// reading it into memory.
const MAX_BODY_BYTES = 262144;
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) {
    http_response_code(413);
    exit(json_encode(['error' => 'Payload too large']));
}
$input = fopen('php://input', 'rb');
$body  = $input ? stream_get_contents($input, MAX_BODY_BYTES + 1) : false;
if ($body === false || strlen($body) > MAX_BODY_BYTES) {
    http_response_code(413);
    exit(json_encode(['error' => 'Payload too large']));
}
$data = json_decode($body, true);

if (!is_array($data)) {
    http_response_code(400);
    exit(json_encode(['error' => 'Invalid JSON']));
}

// ── Map Smoobu event → PostHog event name ─────────────────────────────────────

/** Only short scalar values are forwarded; anything else becomes null. */
function scalar_or_null($value, int $maxLength = 200)
{
    if (is_int($value) || is_float($value) || is_bool($value)) {
        return $value;
    }
    return is_string($value) ? substr($value, 0, $maxLength) : null;
}

$action    = $data['action']  ?? $data['type'] ?? 'unknown';
// The action ends up inside an event name: keep it to a plain identifier.
$action    = is_string($action) ? substr(preg_replace('/[^A-Za-z0-9_]/', '', $action), 0, 40) : 'unknown';
if ($action === '') {
    $action = 'unknown';
}
$booking   = $data['data']    ?? $data;
if (!is_array($booking)) {
    $booking = [];
}

$eventMap = [
    'newReservation'        => 'smoobu_booking_confirmed',
    'reservationModified'   => 'smoobu_booking_modified',
    'cancelledReservation'  => 'smoobu_booking_cancelled',
    'newInquiry'            => 'smoobu_inquiry_received',
];

$eventName = $eventMap[$action] ?? 'smoobu_webhook_' . $action;

// ── Build PostHog properties ──────────────────────────────────────────────────

$guestEmail  = scalar_or_null($booking['guestEmail'] ?? $booking['email'] ?? null);
$guestEmail  = is_string($guestEmail) && $guestEmail !== '' ? $guestEmail : null;
$bookingId   = scalar_or_null($booking['id'] ?? $booking['reservationId'] ?? null) ?? 'unknown';
$distinctId  = $guestEmail ?? 'smoobu_booking_' . $bookingId;

$properties = [
    'booking_id'        => $bookingId,
    'apartment_id'      => $booking['apartmentId']  ?? null,
    'apartment_name'    => $booking['apartment']    ?? null,
    'channel'           => $booking['channel']      ?? null,
    'check_in'          => $booking['arrival']      ?? $booking['checkIn']   ?? null,
    'check_out'         => $booking['departure']    ?? $booking['checkOut']  ?? null,
    'guests'            => $booking['adults']       ?? null,
    'price_total'       => $booking['price']        ?? $booking['totalPrice'] ?? null,
    'currency'          => $booking['currency']     ?? 'EUR',
    'guest_country'     => $booking['guestCountry'] ?? null,
    'source'            => 'smoobu_webhook',
];
$properties = array_map('scalar_or_null', $properties);

// ── Send to PostHog ───────────────────────────────────────────────────────────

$payload = json_encode([
    'api_key'     => POSTHOG_API_KEY,
    'event'       => $eventName,
    'distinct_id' => $distinctId,
    'properties'  => $properties,
]);

$ch = curl_init(POSTHOG_HOST . '/capture/');
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $payload,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    CURLOPT_TIMEOUT        => 5,
]);

$response   = curl_exec($ch);
$httpStatus = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

// ── Respond to Smoobu ─────────────────────────────────────────────────────────

if ($httpStatus === 200) {
    http_response_code(200);
    echo json_encode(['ok' => true, 'event' => $eventName]);
} else {
    // Still return 200 to Smoobu so it doesn't keep retrying,
    // but log the PostHog failure.
    error_log("[smoobu-webhook] PostHog returned HTTP $httpStatus: $response");
    http_response_code(200);
    echo json_encode(['ok' => false, 'posthog_status' => $httpStatus]);
}
