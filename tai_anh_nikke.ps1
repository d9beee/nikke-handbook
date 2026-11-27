# tai_anh_nikke.ps1 - tai anh the doc NIKKE (rong 256px, cao ~460-512px) tu wiki NIKKE tren Fandom vao thu muc nikke\ (canh index.html)
# Cach chay: mo PowerShell trong thu muc repo (noi co index.html), go:
#   powershell -ExecutionPolicy Bypass -File .\tai_anh_nikke.ps1           (chi tai con chua co anh)
#   powershell -ExecutionPolicy Bypass -File .\tai_anh_nikke.ps1 -TatCa    (tai lai tat ca, ghi de)
# Nguon: anh "{Ten} MI.png" tren https://nikke-goddess-of-victory-international.fandom.com (vd "Anis Star MI.png"),
#        lay duong dan qua api.php (prop=imageinfo), moi lan hoi 40 con.
# Ten file: chu thuong, bo phan trong ngoac, bo dau ":", dau "." thanh cach, cach thanh "_"
#   vd "Mast: Romantic Maid" -> mast_romantic_maid.png, "Siren (Little Mermaid)" -> siren.png, "E.H." -> e_h.png
# Report goi anh bang dung quy tac nay (thu .webp truoc, roi .png); thieu file thi anh tu an, trang khong vo.

param([switch]$TatCa)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$UA  = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) nikke-guide-script'
$API = 'https://nikke-goddess-of-victory-international.fandom.com/api.php'

# danh sach NIKKE co trong Report (acc chinh, acc clone va cac con duoc goi y)
$Names = @(
  'Marian: Queen','Anis: Star','Rapi: Red Hood','Siren','Snow White: Heavy Arms','Scarlet: Goddeath','Scarlet: Black Shadow',
  'Mast: Romantic Maid','Nayuta','Liberalio','Ada Wong','Neon: Vision Eye','Vesti: Tactical Upgrade','Ein','Red Hood',
  'Anchor: Innocent Maid','Cinderella','Milk: Blooming Bunny','Anis: Sparkling Summer','Rouge','Ade: Agent Bunny','Liter',
  'Alice','Naga','Tia','Eunhwa: Tactical Upgrade','Quency: Escape Queen','Mint','Arcana: Fortune Mate','Rapunzel: Sanctuary',
  'Asuka Shikinami Langley','Scarlet','Blanc','Modernia','Trina','Volume','Helm','Privaty','Phantom','Emma: Tactical Upgrade',
  'D: Killer Wife','Tove','Drake','Label','Isabel','Arcana','Snow White','Soda: Twinkling Bunny','Privaty: Unkind Maid','Mana',
  'Noir','Dorothy','Snow White: Innocent Days','Flora','Miranda','Laplace','Centi','Zwei','Rapunzel','Noise','Biscuit',
  'Alice: Wonderland Bunny','Mica: Snow Buddy','Chime','Poli','Noah','Avistar','Guillotine','Rupee','Soline','Moran','Sugar',
  'Diesel','Milk','Admi','Exia','Viper','Vesti','Rei','Sin','Signal',
  '2B','A2','Clay','Elegg','Ludmilla','Julia','Trony','Guilty','Snow Crane','Rapunzel: Pure Grace','Kilo','Nero','Rumani','Brid',
  'D','Marciana','Novel','Quiry','Yuni','Bay','Pepper','Jackal','Frima','Folkwang','Mori','Maiden','Emma','Aria',
  'Neon: Blue Ocean','Rosanna','Crow','Eunhwa','Mary','Yan',
  'Crown','Laplace: Ultimate Hero','Drake: Great Villain','Bready','Mast','Harran','Ade','Dolla',
  'Mihara: Bonding Chain','Cinderella: Crystal Wave','Dorothy: Serendipity','Prika','Soline: Frost Ticket','Velvet','E.H.',
  # 27/11: ban SR dung trong doi (PvP C co Anis, Solo Raid doi 5 co Neon)
  'Anis','Neon'
)

# ten tren wiki khac ten trong Report
$Wiki = @{ 'Siren' = 'Little Mermaid' }

function Slug([string]$s) { ((($s -replace '\(.*?\)', '') -replace ':', '' -replace '\.', ' ').Trim().ToLower()) -replace '\s+', '_' }
function FileTitle([string]$n) { $w = $Wiki[$n]; if (-not $w) { $w = $n }; 'File:' + ($w -replace ':', '') + ' MI.png' }

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out  = Join-Path $root 'nikke'
New-Item -ItemType Directory -Force -Path $out | Out-Null

# bo qua con da co anh (.webp hoac .png cung ten), tru khi chay voi -TatCa
$todo = @(); $skip = 0
foreach ($n in $Names) {
  $s = Slug $n
  if (-not $TatCa -and ((Test-Path (Join-Path $out "$s.webp")) -or (Test-Path (Join-Path $out "$s.png")))) { $skip++ } else { $todo += $n }
}
Write-Host "Can tai: $($todo.Count) con - da co san: $skip con"

$ok = 0; $miss = @(); $fail = @()
for ($i = 0; $i -lt $todo.Count; $i += 40) {
  $batch = $todo[$i..([Math]::Min($i + 39, $todo.Count - 1))]
  $byTitle = @{}; foreach ($n in $batch) { $byTitle[(FileTitle $n)] = $n }
  $q = ($byTitle.Keys | ForEach-Object { [uri]::EscapeDataString($_) }) -join '%7C'
  $r = Invoke-RestMethod -UserAgent $UA -Uri "$API`?action=query&prop=imageinfo&iiprop=url&format=json&titles=$q"
  # wiki co the doi cach viet ten (vd gach duoi -> cach); theo danh sach "normalized" de tim lai ten goc
  $norm = @{}; if ($r.query.normalized) { foreach ($m in $r.query.normalized) { $norm[$m.to] = $m.from } }
  foreach ($p in $r.query.pages.PSObject.Properties) {
    $pg = $p.Value; $t = $pg.title; if ($norm[$t]) { $t = $norm[$t] }
    $n = $byTitle[$t]; if (-not $n) { continue }
    if (-not $pg.imageinfo) { $miss += $n; continue }
    $file = Join-Path $out ((Slug $n) + '.png')
    try {
      Invoke-WebRequest -UserAgent $UA -Uri $pg.imageinfo[0].url -OutFile $file -UseBasicParsing
      $ok++; Write-Host ("  OK   {0,-28} -> nikke\{1}" -f $n, (Split-Path -Leaf $file))
    } catch {
      $fail += $n; Write-Host ("  LOI  {0,-28} (khong tai duoc)" -f $n) -ForegroundColor Yellow
    }
  }
}

Write-Host ''
Write-Host "Xong: tai duoc $ok / $($todo.Count) anh vao $out" -ForegroundColor Green
if ($miss) { Write-Host ('Wiki chua co anh MI cho: ' + ($miss -join ', ')) -ForegroundColor Yellow }
if ($fail) { Write-Host ('Co anh nhung tai loi: ' + ($fail -join ', ')) -ForegroundColor Yellow }
Write-Host 'Nho push thu muc nikke\ len GitHub cung index.html. Thu muc nikke_icon\ cu co the xoa.'
