<?php
require_once __DIR__ . '/../lib.php';

// POST {module, visits, attempts, ratings, marks, glossary} for the logged-in user. The module's start page and its end-of-test page send
// it, and every page on pagehide / when the tab is hidden.
requireMethod('POST');

$userId   = requireUser()['id'];
$body     = jsonBody();
$moduleId = requireModule($body['module'] ?? null);

// JS millisecond timestamp → UTC DATETIME(3); null if it is no plausible time.
function toDatetime($ms): ?string {
    if (!is_int($ms) && !is_float($ms)) return null;
    $ms = (int) $ms;
    if ($ms < 946684800000 || $ms > 4102444800000) return null;   // 2000 to 2100
    return gmdate('Y-m-d H:i:s', intdiv($ms, 1000)) . sprintf('.%03d', $ms % 1000);
}

function isId($value, int $maxLength): bool {
    return is_string($value) && $value !== '' && strlen($value) <= $maxLength;
}

// '/learning/e1?page=2&path=learn' → route, sub-page and query. session_id is dropped: older module builds
// still carried it in their URLs.
function splitPage($page): ?array {
    if (!is_string($page) || $page === '') return null;
    [$route, $query] = array_pad(explode('?', $page, 2), 2, '');
    parse_str($query, $params);
    unset($params['session_id']);
    $query   = http_build_query($params);
    $subpage = isset($params['page']) && is_string($params['page']) ? $params['page'] : null;
    if (strlen($route) > 100 || strlen($query) > 255 || strlen((string) $subpage) > 20) return null;
    return [$route, $subpage, $query];
}

// A marked passage: {exact, prefix, suffix, pos}, the text with formulas as TeX. null if malformed.
function validAnchor($a): ?array {
    if (!is_array($a)) return null;
    $exact  = $a['exact'] ?? null;
    $prefix = $a['prefix'] ?? '';
    $suffix = $a['suffix'] ?? '';
    $pos    = $a['pos'] ?? 0;
    if (!is_string($exact) || $exact === '' || mb_strlen($exact) > 1000) return null;
    if (!is_string($prefix) || mb_strlen($prefix) > 60 || !is_string($suffix) || mb_strlen($suffix) > 60) return null;
    if (!is_int($pos) || $pos < 0) return null;
    return ['exact' => $exact, 'prefix' => $prefix, 'suffix' => $suffix, 'pos' => $pos];
}

$visits   = is_array($body['visits']   ?? null) ? $body['visits']   : [];
$attempts = is_array($body['attempts'] ?? null) ? $body['attempts'] : [];
$ratings  = is_array($body['ratings']  ?? null) ? $body['ratings']  : [];
$marks    = is_array($body['marks']    ?? null) ? $body['marks']    : [];
$glossary = is_array($body['glossary'] ?? null) ? $body['glossary'] : [];
$skipped  = 0;

$pdo = getDb();
$pdo->beginTransaction();

try {
    // A row that is already stored stays as it is: the first version counts.
    $s = $pdo->prepare(
        'INSERT INTO page_visits (user_id, module_id, route, subpage, query, duration_s, started_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    foreach ($visits as $v) {
        $page      = splitPage($v['page'] ?? null);
        $startedAt = toDatetime($v['startTime'] ?? null);
        $duration  = $v['duration_s'] ?? null;
        if ($page === null || $startedAt === null || ($duration !== null && !is_numeric($duration))) {
            $skipped++;
            continue;
        }
        $s->execute([$userId, $moduleId, $page[0], $page[1], $page[2], $duration, $startedAt]);
    }

    $s = $pdo->prepare(
        'INSERT INTO question_attempts
           (user_id, module_id, kind, unit_id, question_id, attempt_no, is_correct,
            points_awarded, max_points, answer, correct_answer, texts, answered_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    foreach ($attempts as $a) {
        $answeredAt = toDatetime($a['answeredAt'] ?? null);
        $attemptNo  = $a['attemptNo'] ?? null;
        $points     = $a['pointsAwarded'] ?? null;
        $maxPoints  = $a['maxPoints'] ?? null;
        if (
            $answeredAt === null
            || !in_array($a['kind'] ?? null, ['learning', 'test'], true)
            || !isId($a['unitId'] ?? null, 100)
            || !isId($a['questionId'] ?? null, 100)
            || !is_int($attemptNo) || $attemptNo < 1
            || !is_bool($a['isCorrect'] ?? null)
            || ($points !== null && !is_int($points))
            || ($maxPoints !== null && !is_int($maxPoints))
        ) {
            $skipped++;
            continue;
        }
        $s->execute([
            $userId, $moduleId, $a['kind'], $a['unitId'], $a['questionId'], $attemptNo,
            $a['isCorrect'] ? 1 : 0,
            $points,
            $maxPoints,
            json_encode($a['answer'] ?? null),
            json_encode($a['correctAnswer'] ?? null),
            json_encode($a['texts'] ?? null),
            $answeredAt,
        ]);
    }

    // Mental-effort ratings: 1..9, or null for "Keine Angabe".
    $s = $pdo->prepare(
        'INSERT INTO effort_ratings (user_id, module_id, unit_id, rating, shown_at, answered_at, context)
         VALUES (?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    foreach ($ratings as $r) {
        $rating     = $r['rating'] ?? null;
        $shownAt    = toDatetime($r['shownAt'] ?? null);
        $answeredAt = toDatetime($r['answeredAt'] ?? null);
        $context    = $r['context'] ?? null;
        if (
            $shownAt === null || $answeredAt === null
            || !isId($r['unitId'] ?? null, 100)
            || ($rating !== null && (!is_int($rating) || $rating < 1 || $rating > 9))
            || ($context !== null && !is_array($context))
        ) {
            $skipped++;
            continue;
        }
        $s->execute([
            $userId, $moduleId, $r['unitId'], $rating, $shownAt, $answeredAt,
            $context === null ? null : json_encode($context),
        ]);
    }

    // Marked passages: create, resolve, reopen and delete events (mark_events in schema.sql).
    $s = $pdo->prepare(
        'INSERT INTO mark_events (user_id, module_id, event_id, mark_id, action, kind, route, subpage, anchor, event_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    $uuid = '/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i';
    foreach ($marks as $m) {
        $at      = toDatetime($m['at'] ?? null);
        $eventId = $m['eventId'] ?? null;
        $markId  = $m['markId'] ?? null;
        $action  = $m['action'] ?? null;
        $kind    = $m['kind'] ?? null;
        $anchor  = validAnchor($m['anchor'] ?? null);
        $route   = $m['route'] ?? null;
        $page    = $m['page'] ?? null;
        if (
            $at === null
            || !is_string($eventId) || !preg_match($uuid, $eventId)
            || !is_string($markId) || !preg_match($uuid, $markId)
            || !in_array($action, ['create', 'delete', 'resolve', 'reopen'], true)
            || ($action === 'create' && (
                $anchor === null
                || !in_array($kind, ['important', 'unclear'], true)
                || !isId($route, 100) || $route[0] !== '/'
                || ($page !== null && !isId($page, 20))
            ))
        ) {
            $skipped++;
            continue;
        }
        $create = $action === 'create';
        $s->execute([
            $userId, $moduleId, strtolower($eventId), strtolower($markId), $action,
            $create ? $kind : null,
            $create ? $route : null,
            $create ? $page : null,
            $create ? json_encode($anchor, JSON_UNESCAPED_UNICODE) : null,
            $at,
        ]);
    }

    // Views in the glossary overlay: a term, or the list (term null), with how it was reached (glossary_views).
    $s = $pdo->prepare(
        'INSERT INTO glossary_views (user_id, module_id, event_id, term, source, searched, resumed, route, subpage, opened_at, duration_s)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE id = id'
    );
    foreach ($glossary as $g) {
        $eventId  = $g['eventId'] ?? null;
        $term     = $g['term'] ?? null;
        $source   = $g['source'] ?? null;
        $page     = splitPage($g['page'] ?? null);
        $openedAt = toDatetime($g['openedAt'] ?? null);
        $duration = $g['duration_s'] ?? null;
        $isList   = in_array($source, ['button', 'back'], true);
        if (
            $openedAt === null || $page === null
            || !is_string($eventId) || !preg_match($uuid, $eventId)
            || !in_array($source, ['link', 'mark-context', 'list', 'button', 'back'], true)
            || ($isList ? $term !== null : (!isId($term, 60) || !preg_match('/^[a-z0-9-]+$/', $term)))
            || !is_bool($g['searched'] ?? null) || !is_bool($g['resumed'] ?? null)
            || !is_numeric($duration) || $duration < 0 || $duration > 1e7
        ) {
            $skipped++;
            continue;
        }
        $s->execute([
            $userId, $moduleId, strtolower($eventId), $term, $source, $g['searched'] ? 1 : 0, $g['resumed'] ? 1 : 0,
            $page[0], $page[1], $openedAt, round((float) $duration, 2),
        ]);
    }

    $pdo->prepare('UPDATE users SET last_active = UTC_TIMESTAMP(3) WHERE id = ?')->execute([$userId]);
    $pdo->commit();
} catch (Throwable $e) {
    $pdo->rollBack();
    throw $e;
}

if ($skipped > 0) {
    error_log("Progress save for user $userId: skipped $skipped malformed rows");
}

// accepted: what this version stores. A module keeps rows of a kind queued until the portal lists it, so data sent
// to an older save.php (which answers 200 and ignores unknown keys) isn't dropped as sent.
respond(200, ['ok' => true, 'skipped' => $skipped, 'accepted' => ['visits', 'attempts', 'ratings', 'marks', 'glossary']]);
