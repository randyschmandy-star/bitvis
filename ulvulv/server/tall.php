<?php
// Viser tallene fra teller.php. Filen ligger på serveren under et navn som ikke kan gjettes.
date_default_timezone_set('Europe/Oslo');
header('Cache-Control: no-store'); header('X-Robots-Tag: noindex'); header('Referrer-Policy: no-referrer');
$fil = __DIR__ . '/teller-data.php';
$d = is_file($fil) ? json_decode(substr(file_get_contents($fil), strlen("<?php exit; ?>\n")), true) : [];
$feil = !is_array($d); if ($feil) $d = [];
krsort($d);
function sum($d, $fra) { $s = ['start' => 0, 'ferdig' => 0, 'tid' => 0, 'hint' => 0]; foreach ($d as $dag => $r) if ($dag >= $fra) foreach ($s as $k => $_) $s[$k] += $r[$k] ?? 0; return $s; }
$alt = sum($d, ''); $n = $alt['ferdig'];
$mnd = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
$dato = fn($x) => (int) substr($x, 8) . '. ' . $mnd[(int) substr($x, 5, 2) - 1] . ' ' . substr($x, 0, 4);
$B = 'https://randyschmandy-star.github.io/bitvis/ulvulv/';
?><!DOCTYPE html>
<html lang="nb"><head><meta charset="utf-8"><title>Tall for Innelåst på UlvUlv Scene</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<style>
@font-face{font-family:Fell;src:url(<?= $B ?>font/im-fell-english-latin-400-normal.woff2)}
body{margin:0;padding:32px 20px 60px;background:#eadbb9;color:#3a2413;font:21px/1.45 Fell,serif}
main{max-width:640px;margin:auto}img{display:block;width:200px;margin:0 auto 14px}
h1{margin:0 0 26px;text-align:center;font:400 38px/1.1 Fell,serif}
table{width:100%;border-collapse:collapse;margin-bottom:34px;font-variant-numeric:lining-nums tabular-nums}
th,td{padding:8px 4px;text-align:right;border-bottom:1px solid #6b482a55;font-weight:400}th:first-child,td:first-child{text-align:left}
thead th{color:#6b1d14}td:not(:first-child){font-family:system-ui,sans-serif}tr.sum td,tr.sum th{font-size:27px}
p{margin:0 0 14px}button{font:inherit;padding:8px 18px;color:#fff;background:#6b1d14;border:0;border-radius:3px;cursor:pointer}
</style></head><body><main>
<img src="<?= $B ?>img/ulvulv.webp" alt="UlvUlv"><h1>Innelåst på UlvUlv Scene</h1>
<?php if ($feil): ?><p>Tallene kan ikke leses akkurat nå.</p><?php endif ?>
<table><thead><tr><th></th><th>Startet</th><th>Fullført</th></tr></thead><tbody>
<?php foreach (['I dag' => date('Y-m-d'), 'Siste 7 dager' => date('Y-m-d', strtotime('-6 days')), 'Siste 30 dager' => date('Y-m-d', strtotime('-29 days')), 'Totalt' => ''] as $navn => $fra): $s = sum($d, $fra) ?>
<tr<?= $fra === '' ? ' class="sum"' : '' ?>><th><?= $navn ?></th><td><?= $s['start'] ?></td><td><?= $s['ferdig'] ?></td></tr>
<?php endforeach ?></tbody></table>
<?php if ($n): ?><p>De som kom seg ut, brukte i snitt <?= max(1, round($alt['tid'] / $n / 60)) ?> minutter og <?= str_replace('.', ',', (string) round($alt['hint'] / $n, 1)) ?> hint.</p><?php endif ?>
<?php if ($d): ?><table><thead><tr><th>Dag</th><th>Startet</th><th>Fullført</th></tr></thead><tbody>
<?php foreach (array_slice($d, 0, 60, true) as $dag => $r): ?><tr><td><?= $dato($dag) ?></td><td><?= (int) $r['start'] ?></td><td><?= (int) $r['ferdig'] ?></td></tr>
<?php endforeach ?></tbody></table><?php endif ?>
<p id="s"></p><button id="k" type="button"></button>
</main><script>
const N='ulvulv-ikke-tell',s=document.getElementById('s'),k=document.getElementById('k');
function vis(){const av=localStorage.getItem(N);s.textContent=av?'Spill fra denne nettleseren telles ikke.':'Spill fra denne nettleseren telles.';k.textContent=av?'Tell meg også':'Ikke tell meg'}
k.onclick=()=>{localStorage.getItem(N)?localStorage.removeItem(N):localStorage.setItem(N,1);vis()};vis();
</script></body></html>
