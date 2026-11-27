# tai_spine.ps1 - tai mo hinh Spine (Live2D) cua NIKKE ve repo de thu ky o Sanh chay khong can may chu ngoai.
# Cach chay (mo PowerShell trong thu muc co index.html):
#   powershell -ExecutionPolicy Bypass -File .\tai_spine.ps1
# Tuy chon:
#   -TatCa        tai lai ca file da co
#   -ChiSanh      chi tai tu the Sanh (bo Ngam, Cover) cho nhe
#   -Ten "Crown","Anis: Star"   chi tai nhung NIKKE nay thay vi ca roster
# Ket qua:
#   l2d/map.json              ten NIKKE -> ma (vd "anis: star" -> c017)
#   l2d/{ma}/...              .skel, .atlas, .png cho Sanh; aim/ va cover/ cho Ngam, Cover
#   lib/spine-player-4.0.min.js, lib/spine-player-4.1.min.js   thu vien ve Spine
# Nguon: Nikke-db (github.com/Nikke-db), spine-player chinh thuc tren jsDelivr.

#   -KhongVoice   khong tai giong noi
#   -ChiVoice     chi tai giong noi (bo qua mo hinh Spine)
# Giong noi luu o voice/{ma}/{ma}_Lobby_Touch_1.mp3 ... (nguon static.dotgg.gg cua nikke.gg, tieng Nhat)

param([switch]$TatCa, [switch]$ChiSanh, [string[]]$Ten, [switch]$KhongVoice, [switch]$ChiVoice)

$VREM = 'https://static.dotgg.gg/nikke/voice/ja/'
$VOICE = @('Lobby_Touch_1','Lobby_Touch_2','Lobby_Touch_3','Lobby_Touch_Love_1','Lobby_Touch_Love_2','Lobby_Touch_Love_3','Lobby_Stay_1','Lobby_Stay_Love_1')

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$html = Join-Path $root 'index.html'
if (-not (Test-Path $html)) { Write-Host "Khong thay index.html canh script. Dat script vao thu muc repo roi chay lai." -ForegroundColor Red; exit 1 }

$RAW   = 'https://raw.githubusercontent.com/Nikke-db/'
$ASSET = $RAW + 'Nikke-db.github.io/main/l2d/'
$MAPURL = $RAW + 'nikke-db-vue/main/src/utils/json/l2d.json'
$RT = @{
  '4.0' = 'https://cdn.jsdelivr.net/npm/@esotericsoftware/spine-player@4.0.31/dist/iife/spine-player.min.js'
  '4.1' = 'https://cdn.jsdelivr.net/npm/@esotericsoftware/spine-player@4.1.56/dist/iife/spine-player.min.js'
}
$utf8 = New-Object System.Text.UTF8Encoding $false

function Norm([string]$s) { return (($s.ToLower()) -replace '\s+', ' ').Trim() }

$script:ok = 0; $script:skip = 0; $script:fail = @()
function Get-File([string]$url, [string]$out, [switch]$Optional) {
  if ((-not $TatCa) -and (Test-Path $out) -and ((Get-Item $out).Length -gt 0)) { $script:skip++; return $true }
  $dir = Split-Path -Parent $out
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  for ($i = 1; $i -le 3; $i++) {
    try {
      Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing -TimeoutSec 120
      $script:ok++; return $true
    } catch {
      $code = $null
      if ($_.Exception.Response) { $code = [int]$_.Exception.Response.StatusCode }
      if (Test-Path $out) { Remove-Item $out -Force }
      if ($code -eq 404) { if (-not $Optional) { $script:fail += $url }; return $false }
      Start-Sleep -Seconds (2 * $i)
    }
  }
  $script:fail += $url; return $false
}

# 1) thu vien spine-player
Write-Host "== Thu vien Spine ==" -ForegroundColor Cyan
foreach ($v in $RT.Keys) { [void](Get-File $RT[$v] (Join-Path $root "lib/spine-player-$v.min.js")) }

# 2) danh sach NIKKE: doc tu bang roster trong index.html (dong dang ['b1','Ten',...])
if ($Ten) { $names = $Ten }
else {
  $src = [IO.File]::ReadAllText($html, [Text.Encoding]::UTF8)
  # moi dong roster cua ca hai acc: ['b1','Ten',...] hoac ['','Ten',...] (bo dong nhom ['G',...])
  $names = [regex]::Matches($src, "\['(?:b[0-3])?','((?:[^'\\]|\\.)+)'") | ForEach-Object { $_.Groups[1].Value -replace "\\'", "'" }
  # them ten tu bang ky nang (dong dang 'Ten':['S1',...])
  $names += [regex]::Matches($src, "(?m)^'((?:[^'\\]|\\.)+)':\['") | ForEach-Object { $_.Groups[1].Value -replace "\\'", "'" }
}
# Asuka va Ada Wong (hop tac) khong co Live2D: bo qua
$names = $names | Where-Object { $_ -notmatch '^(Asuka|Ada Wong)' }
$names = $names | Sort-Object -Unique
Write-Host ("== Tim thay {0} NIKKE trong roster ==" -f $names.Count) -ForegroundColor Cyan

# 3) bang ten -> ma cua Nikke-db (uu tien ma goc c017 hon ma skin c017_01)
$list = Invoke-RestMethod -Uri $MAPURL -UseBasicParsing
$M = @{}
foreach ($x in $list) {
  if (-not $x.name -or -not $x.id) { continue }
  if ($x.id -notmatch '^c\d') { continue }
  $k = Norm $x.name
  if (-not $M.ContainsKey($k) -or (($M[$k] -match '_') -and ($x.id -notmatch '_'))) { $M[$k] = $x.id }
}
function Find-Id([string]$n) {
  $c = @($n, ($n -replace '\s*\(.*?\)\s*', ' '))
  $p = [regex]::Match($n, '\((.*?)\)'); if ($p.Success) { $c += $p.Groups[1].Value }
  foreach ($s in $c) { $k = Norm $s; if ($M.ContainsKey($k)) { return $M[$k] } }
  # so khop long: bo dau cau va khoang trang (giong index.html)
  foreach ($s in $c) { $l = (Norm $s) -replace '[^a-z0-9]', ''; if (-not $l) { continue }
    foreach ($k in $M.Keys) { if (($k -replace '[^a-z0-9]', '') -eq $l) { return $M[$k] } } }
  return $null
}

# giu lai map.json cu (neu chay voi -Ten) roi them ten moi
$mapFile = Join-Path $root 'l2d/map.json'
$out = @{}
if (Test-Path $mapFile) {
  try { (Get-Content $mapFile -Raw -Encoding UTF8 | ConvertFrom-Json).PSObject.Properties | ForEach-Object { $out[$_.Name] = $_.Value } } catch {}
}
$noId = @()
$poses = if ($ChiVoice) { @() } elseif ($ChiSanh) { @('fb') } else { @('fb', 'aim', 'cover') }
$noPose = @()
$n = 0
foreach ($name in $names) {
  $n++
  $id = Find-Id $name
  if (-not $id) { $noId += $name; continue }
  $out[(Norm $name)] = $id
  Write-Host ("[{0}/{1}] {2} -> {3}" -f $n, $names.Count, $name, $id)
  foreach ($p in $poses) {
    switch ($p) {
      'fb'    { $rel = "$id/"; $base = "${id}_00" }
      'aim'   { $rel = "$id/aim/"; $base = "${id}_aim_00" }
      'cover' { $rel = "$id/cover/"; $base = "${id}_cover_00" }
    }
    $dir = Join-Path $root ("l2d/" + $rel)
    $okSkel = Get-File ($ASSET + $rel + "$base.skel") (Join-Path $dir "$base.skel") -Optional:($p -ne 'fb')
    if (-not $okSkel) { if ($p -ne 'fb') { $noPose += "$name ($p)" }; continue }
    $atlas = Join-Path $dir "$base.atlas"
    if (-not (Get-File ($ASSET + $rel + "$base.atlas") $atlas)) { continue }
    # moi trang anh .png ma atlas can (dong ket thuc bang .png)
    Get-Content $atlas -Encoding UTF8 | Where-Object { $_.Trim() -match '\.png$' } | ForEach-Object {
      $png = $_.Trim()
      [void](Get-File ($ASSET + $rel + $png) (Join-Path $dir $png))
    }
  }
  # giong noi tieng Nhat (nguon cua nikke.gg): thoai cham Sanh va thoai cho, khoang 40 kB moi file
  if (-not $KhongVoice) {
    $vid = $id -replace '_\d+$', ''
    foreach ($k in $VOICE) {
      [void](Get-File ($VREM + "${vid}_$k.mp3") (Join-Path $root "voice/$vid/${vid}_$k.mp3") -Optional)
    }
  }
}

# 4) ghi map.json
$sorted = [ordered]@{}
foreach ($k in ($out.Keys | Sort-Object)) { $sorted[$k] = $out[$k] }
if (-not (Test-Path (Join-Path $root 'l2d'))) { New-Item -ItemType Directory -Force -Path (Join-Path $root 'l2d') | Out-Null }
[IO.File]::WriteAllText($mapFile, ($sorted | ConvertTo-Json), $utf8)

# 5) tong ket
$size = 0
if (Test-Path (Join-Path $root 'l2d')) { $size = (Get-ChildItem (Join-Path $root 'l2d') -Recurse -File | Measure-Object Length -Sum).Sum }
Write-Host ""
Write-Host "== Xong ==" -ForegroundColor Green
Write-Host ("Tai moi: {0} file | Da co san (bo qua): {1} file | Thu muc l2d: {2:N0} MB" -f $script:ok, $script:skip, ($size / 1MB))
if ($noId.Count)   { Write-Host ("Nikke-db chua co ma cho: " + ($noId -join ', ')) -ForegroundColor Yellow }
if ($noPose.Count) { Write-Host ("Khong co tu the: " + ($noPose -join ', ')) -ForegroundColor DarkYellow }
if ($script:fail.Count) { Write-Host "Tai loi (chay lai script de thu tiep):" -ForegroundColor Red; $script:fail | ForEach-Object { Write-Host "  $_" } }
Write-Host "Nho push ca thu muc l2d/, voice/ va lib/ len GitHub."
