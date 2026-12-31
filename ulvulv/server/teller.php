<?php
// Teller hvor mange ganger spillet startes og fullføres. Lagrer bare antall per dag: ingen IP-adresser, navn eller informasjonskapsler.
date_default_timezone_set('Europe/Oslo');
$fra = $_SERVER['HTTP_ORIGIN'] ?? '';
$h = $_POST['h'] ?? '';
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || !in_array($fra, ['https://ulvulv-scene.no', 'https://www.ulvulv-scene.no', 'https://randyschmandy-star.github.io'], true) || !in_array($h, ['start', 'ferdig'], true)) { http_response_code(400); exit; }
$f = fopen(__DIR__ . '/teller-data.php', 'c+');
if (!$f || !flock($f, LOCK_EX)) { http_response_code(500); exit; }
$vern = "<?php exit; ?>\n";
$raa = substr(stream_get_contents($f), strlen($vern));
$d = $raa === '' ? [] : json_decode($raa, true);
if (!is_array($d)) { http_response_code(500); exit; } // rører ikke en ødelagt fil
$i = date('Y-m-d');
$d[$i] = ($d[$i] ?? []) + ['start' => 0, 'ferdig' => 0, 'tid' => 0, 'hint' => 0];
$d[$i][$h]++;
if ($h === 'ferdig') { $d[$i]['tid'] += max(0, min(36000, (int) ($_POST['tid'] ?? 0))); $d[$i]['hint'] += max(0, min(100, (int) ($_POST['hint'] ?? 0))); }
$ut = $vern . json_encode($d);
rewind($f); fwrite($f, $ut); ftruncate($f, strlen($ut)); fflush($f); flock($f, LOCK_UN);
http_response_code(204);
