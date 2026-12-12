<?php
require_once __DIR__ . '/lib.php';

// GET api/export: the whole database for the analysis (interapt-analysis/pull.py), read-only. Not for students: the
// login cookie doesn't count here, only a key from 'export_keys' in config.php, sent as X-Export-Key (a header, so it
// doesn't end up in the server's access log, as it would in the URL). Usernames are left out: students choose them
// freely, so one can be a real name.
//
// The answer is one JSON object per line: {"table": …, "row": {…}} for every row, then {"end": true, …} with the
// number of rows per table. Rows are sent as they are read, so the size doesn't matter for PHP's memory; an answer
// without the last line is incomplete and must be thrown away.
requireMethod('GET');
$exporter = requireExportKey();

// Past the key check the reason may be named (lib.php keeps it to the server's log): whoever has a key has to fix it.
set_exception_handler(function (Throwable $e) {
    error_log('Export error: ' . $e->getMessage());
    if (!headers_sent()) http_response_code(500);
    exit("\n" . json_encode(['error' => $e->getMessage()], JSON_INVALID_UTF8_SUBSTITUTE) . "\n");
});

// users is an allow-list: a column added to the table later stays on the server until it is added here.
const EXPORT_QUERIES = [
    'modules'           => 'SELECT * FROM modules ORDER BY id',
    'users'             => 'SELECT id, cohort, codename, consent_at, created_at, last_active FROM users ORDER BY id',
    'page_visits'       => 'SELECT * FROM page_visits ORDER BY id',
    'question_attempts' => 'SELECT * FROM question_attempts ORDER BY id',
    'effort_ratings'    => 'SELECT * FROM effort_ratings ORDER BY id',
    'mark_events'       => 'SELECT * FROM mark_events ORDER BY id',
    'glossary_views'    => 'SELECT * FROM glossary_views ORDER BY id',
];

// The name belonging to the key sent. config.php holds only the keys' SHA-256 hashes.
function requireExportKey(): string {
    $hash = hash('sha256', (string) ($_SERVER['HTTP_X_EXPORT_KEY'] ?? ''));
    foreach (config()['export_keys'] ?? [] as $name => $expected) {
        if (hash_equals(strtolower((string) $expected), $hash)) return (string) $name;
    }
    respond(401, ['error' => 'invalid export key']);
}

function sendLine(array $data): void {
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR), "\n";
}

$pdo = getDb();
// Row by row instead of the whole result at once (the constant moved in PHP 8.4; the old one is deprecated in 8.5).
$pdo->setAttribute(
    defined('Pdo\Mysql::ATTR_USE_BUFFERED_QUERY')
        ? constant('Pdo\Mysql::ATTR_USE_BUFFERED_QUERY')
        : PDO::MYSQL_ATTR_USE_BUFFERED_QUERY,
    false
);
// All tables as they are at this moment, although students keep saving meanwhile.
$pdo->exec('SET TRANSACTION ISOLATION LEVEL REPEATABLE READ');
$pdo->exec('START TRANSACTION WITH CONSISTENT SNAPSHOT');
$exportedAt = gmdate('Y-m-d\TH:i:s\Z');

header('Content-Type: application/x-ndjson; charset=utf-8');
if (function_exists('set_time_limit')) set_time_limit(300);     // some hosts disable it

$counts = [];
foreach (EXPORT_QUERIES as $table => $sql) {
    $counts[$table] = 0;
    $rows = $pdo->query($sql);
    while ($row = $rows->fetch()) {
        sendLine(['table' => $table, 'row' => $row]);
        $counts[$table]++;
    }
    $rows->closeCursor();
}
$pdo->exec('COMMIT');

sendLine(['end' => true, 'exported_at' => $exportedAt, 'rows' => $counts]);
error_log("Export by $exporter: " . array_sum($counts) . ' rows');
