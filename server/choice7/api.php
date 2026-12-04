<?php
/* ==========================================================================
   ВЫБОР (choice7.ru) — СОХРАНЕНИЕ КАТАЛОГА ИЗ АДМИНКИ.

   С 04.12.2026 сайт целиком живёт на нашем хостинге reg.ru (u3622302):
   /www/choice7.ru. Каталог — data.js рядом с этим файлом; страницы грузят
   его через data.php (мимо 45-дневного кеша nginx для .js).

   Админка (choice7.ru/panel.html, старый admin.html → 301) ходит сюда:
   вход по паролю админки → токен на 30 дней в теле запроса →
   «Сохранить на сайт» кладёт data.js сюда, прежняя версия уходит в
   history/ (её возвращает «Вернуть предыдущую версию»).

   Старый адрес clearinfinance.ru/choice7/api.php подключает этот же файл
   (server/legacy/), поэтому каталог один на оба адреса.

   Ключ подписи токенов — в config.php рядом (в git не лежит):
     <?php return ['sign_key' => '...64 hex...'];
   Сменить пароль: PASS_HASH = sha256(SALT . новый_пароль), тот же хеш —
   в admin.html (PASS_SHA).
   ========================================================================== */

declare(strict_types=1);

ini_set('display_errors', '0');
ini_set('log_errors', '1');

const SALT       = 'vybor-v1-b955b1';
const PASS_HASH  = '1b3a81db78c7dce1d3d9435fb35b62ccc29f04e3a552b5bd07e0e1a522ee37e8';
const DATA_FILE  = 'data.js';
const MAX_BYTES  = 8388608;          // 8 МБ: картинки могут лежать в файле данных
const LIFETIME   = 2592000;          // токен живёт 30 дней
const TRY_LIMIT  = 10;               // попыток пароля
const TRY_WINDOW = 600;              // за 10 минут
const KEEP       = 30;               // сколько прежних версий хранить
const REPO_ZIP   = 'https://codeload.github.com/Daviddavidso/vybor/zip/refs/heads/main';
const NEEDLES    = ['const OFFERS', 'const BRAND'];
const ORIGINS    = [
    'https://choice7.ru',
    'https://www.choice7.ru',
    'https://daviddavidso.github.io',
    'http://localhost:4472',
    'http://127.0.0.1:4472',
];

$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if (in_array($origin, ORIGINS, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Max-Age: 86400');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

$dir = __DIR__;

function out(array $data, int $code = 200): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function signKey(): string
{
    static $key = null;
    if ($key !== null) return $key;
    $cfg = is_file(__DIR__ . '/config.php') ? (include __DIR__ . '/config.php') : [];
    $key = is_array($cfg) ? (string) ($cfg['sign_key'] ?? '') : '';
    return $key;
}

function makeToken(): string
{
    $exp = (string) (time() + LIFETIME);
    return $exp . '.' . hash_hmac('sha256', $exp, signKey());
}

function tokenOk($t): bool
{
    if (!is_string($t) || signKey() === '') return false;
    $i = strpos($t, '.');
    if ($i === false || $i < 1) return false;
    $exp = substr($t, 0, $i);
    $sig = substr($t, $i + 1);
    if (!ctype_digit($exp) || (int) $exp < time()) return false;
    return hash_equals(hash_hmac('sha256', $exp, signKey()), $sig);
}

function published(string $dir): array
{
    $f = $dir . '/published.json';
    if (!is_file($f)) return ['at' => null, 'hash' => null];
    $d = json_decode((string) file_get_contents($f), true);
    return is_array($d) ? $d + ['at' => null, 'hash' => null] : ['at' => null, 'hash' => null];
}

function tries(string $dir): array
{
    $f = $dir . '/.login-tries';
    if (!is_file($f)) return ['n' => 0, 'first' => 0];
    $d = json_decode((string) file_get_contents($f), true);
    if (!is_array($d) || time() - (int) ($d['first'] ?? 0) > TRY_WINDOW) return ['n' => 0, 'first' => 0];
    return ['n' => (int) ($d['n'] ?? 0), 'first' => (int) ($d['first'] ?? 0)];
}

function bumpTries(string $dir, array $t): void
{
    $t = ['n' => $t['n'] + 1, 'first' => $t['first'] ?: time()];
    @file_put_contents($dir . '/.login-tries', json_encode($t));
}

/* Прежние версии: history/20261204-153000.js, новые в конце списка. */
function history(string $dir): array
{
    $list = glob($dir . '/history/*.js') ?: [];
    sort($list, SORT_STRING);
    return $list;
}

function writeAtomic(string $target, string $data): bool
{
    $tmp = $target . '.tmp';
    if (file_put_contents($tmp, $data) === false) { @unlink($tmp); return false; }
    if (!@rename($tmp, $target)) { @unlink($tmp); return false; }
    return true;
}

$raw    = file_get_contents('php://input') ?: '';
$in     = json_decode($raw, true);
if (!is_array($in)) $in = [];
$action = (string) ($in['action'] ?? '');
$authed = tokenOk($in['token'] ?? null);

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    out(['ok' => false, 'error' => 'Только POST.'], 405);
}

if ($action === 'state') {
    out(['ok' => true, 'ready' => signKey() !== '' && is_writable($dir),
         'auth' => $authed, 'published' => published($dir)]);
}

if ($action === 'login') {
    $t = tries($dir);
    if ($t['n'] >= TRY_LIMIT) {
        $wait = TRY_WINDOW - (time() - $t['first']);
        out(['ok' => false, 'error' => 'Слишком много попыток. Подождите '
            . max(1, (int) ceil($wait / 60)) . ' мин. и попробуйте снова.'], 429);
    }
    if (signKey() === '') {
        out(['ok' => false, 'error' => 'Сохранение не настроено. Напишите разработчику.'], 500);
    }
    $pass = trim((string) ($in['password'] ?? ''));
    if ($pass === '' || !hash_equals(PASS_HASH, hash('sha256', SALT . $pass))) {
        bumpTries($dir, $t);
        out(['ok' => false, 'error' => 'Пароль не подошёл. Проверьте раскладку и заглавные буквы.'], 401);
    }
    @unlink($dir . '/.login-tries');
    out(['ok' => true, 'auth' => true, 'token' => makeToken(), 'published' => published($dir)]);
}

if ($action === 'logout') {
    out(['ok' => true, 'auth' => false]);
}

if (!$authed) out(['ok' => false, 'error' => 'Нужно войти заново.', 'auth' => false], 401);

if ($action === 'publish' || $action === 'rollback') {
    $target = $dir . '/' . DATA_FILE;
    @mkdir($dir . '/history', 0755, true);

    if ($action === 'rollback') {
        $hist = history($dir);
        if (!$hist) out(['ok' => false, 'error' => 'Предыдущей версии нет — откатывать не к чему.'], 409);
        $from = end($hist);
        $data = (string) file_get_contents($from);
        if (!writeAtomic($target, $data)) {
            out(['ok' => false, 'error' => 'Не получилось вернуть версию: нет прав на запись. Напишите разработчику.'], 500);
        }
        @unlink($from);   // следующий откат шагнёт ещё на версию назад
    } else {
        $data = (string) ($in['data'] ?? '');
        if ($data === '') out(['ok' => false, 'error' => 'Пустые данные — публиковать нечего.'], 400);
        if (strlen($data) > MAX_BYTES) {
            out(['ok' => false, 'error' => 'Слишком много данных: скорее всего, дело в тяжёлой картинке. Уменьшите её и попробуйте снова.'], 413);
        }
        foreach (NEEDLES as $needle) {
            if (!str_contains($data, $needle)) {
                out(['ok' => false, 'error' => 'Файл собран неправильно: не хватает блока «' . $needle . '».'], 400);
            }
        }
        if (str_contains($data, '<?') || stripos($data, '</script') !== false) {
            out(['ok' => false, 'error' => 'В данных недопустимый фрагмент кода.'], 400);
        }
        if (is_file($target)) {
            $cur = (string) file_get_contents($target);
            if ($cur !== $data) @copy($target, $dir . '/history/' . date('Ymd-His') . '.js');
        }
        if (!writeAtomic($target, $data)) {
            out(['ok' => false, 'error' => 'Не получилось сохранить: нет прав на запись. Напишите разработчику.'], 500);
        }
        $hist = history($dir);
        while (count($hist) > KEEP) { @unlink(array_shift($hist)); }
    }

    $info = ['at' => date('c'), 'hash' => hash('sha256', $data)];
    @file_put_contents($dir . '/published.json', json_encode($info, JSON_UNESCAPED_UNICODE));
    out(['ok' => true, 'published' => $info]);
}

if ($action === 'zip') {
    /* Архив сайта с GitHub, но с ТЕКУЩИМ каталогом внутри: в репозитории
       data.js может быть старше того, что сохранено из админки. Архив
       кладётся под случайным именем и живёт час. */
    $zdir = defined('ZIP_DIR') ? ZIP_DIR : $dir . '/zips';
    @mkdir($zdir, 0755, true);
    foreach (glob($zdir . '/*.zip') ?: [] as $old) {
        if (time() - (int) @filemtime($old) > 3600) @unlink($old);
    }
    $url = REPO_ZIP;
    if (class_exists('ZipArchive') && function_exists('curl_init')) {
        $tmp = tempnam(sys_get_temp_dir(), 'vyb') ?: '';
        $fh  = $tmp !== '' ? fopen($tmp, 'wb') : false;
        if ($fh) {
            $ch = curl_init(REPO_ZIP);
            curl_setopt_array($ch, [CURLOPT_FILE => $fh, CURLOPT_FOLLOWLOCATION => true,
                CURLOPT_TIMEOUT => 25, CURLOPT_USERAGENT => 'choice7-admin']);
            $okDl = curl_exec($ch) && curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200;
            curl_close($ch);
            fclose($fh);
            $zip = new ZipArchive();
            if ($okDl && $zip->open($tmp) === true) {
                $root = '';
                $first = $zip->getNameIndex(0);
                if (is_string($first) && ($p = strpos($first, '/')) !== false) $root = substr($first, 0, $p + 1);
                if (is_file($dir . '/' . DATA_FILE)) {
                    $zip->addFromString($root . 'data.js', (string) file_get_contents($dir . '/' . DATA_FILE));
                }
                $zip->close();
                $name = 'choice7-' . date('Y-m-d') . '-' . bin2hex(random_bytes(12)) . '.zip';
                if (@rename($tmp, $zdir . '/' . $name) || @copy($tmp, $zdir . '/' . $name)) {
                    $self = (isset($_SERVER['HTTP_HOST']) ? 'https://' . $_SERVER['HTTP_HOST'] : '')
                          . rtrim(dirname((string) ($_SERVER['SCRIPT_NAME'] ?? '/choice7/api.php')), '/');
                    $url = $self . '/zips/' . $name;
                }
            }
            @unlink($tmp);
        }
    }
    out(['ok' => true, 'url' => $url]);
}

out(['ok' => false, 'error' => 'Неизвестная команда.'], 400);
