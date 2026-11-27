# chay_may.ps1 - chay So tay chi huy NIKKE tren may o http://localhost:8080
# Dung PowerShell co san trong Windows, khong can Python hay Node.
# Cach dung: bam dup chay_may.bat (hoac: powershell -ExecutionPolicy Bypass -File .\chay_may.ps1 -Port 8080)
# Dung may chu: bam Ctrl+C hoac dong cua so.
param([int]$Port = 8080, [switch]$KhongMo)

$ErrorActionPreference = 'Stop'
$root = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\')
$rootP = $root + '\'

$mime = @{
  '.html'='text/html; charset=utf-8'; '.htm'='text/html; charset=utf-8'
  '.js'='text/javascript; charset=utf-8'; '.mjs'='text/javascript; charset=utf-8'
  '.css'='text/css; charset=utf-8'; '.json'='application/json; charset=utf-8'
  '.md'='text/plain; charset=utf-8'; '.txt'='text/plain; charset=utf-8'
  '.atlas'='text/plain; charset=utf-8'; '.skel'='application/octet-stream'
  '.png'='image/png'; '.webp'='image/webp'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'
  '.gif'='image/gif'; '.svg'='image/svg+xml'; '.ico'='image/x-icon'
  '.mp3'='audio/mpeg'; '.ogg'='audio/ogg'; '.wav'='audio/wav'
  '.woff'='font/woff'; '.woff2'='font/woff2'
}

# tim cong trong: 8080, khong duoc thi thu 8081 ... 8090
$listener = $null
for ($p = $Port; $p -le $Port + 10; $p++) {
  $l = New-Object System.Net.HttpListener
  $l.Prefixes.Add("http://localhost:$p/")
  try { $l.Start(); $listener = $l; $Port = $p; break } catch { $l.Close() }
}
if (-not $listener) { Write-Host "Khong mo duoc cong $Port-$($Port+10). Thu: .\chay_may.ps1 -Port 9000" -ForegroundColor Red; exit 1 }

$url = "http://localhost:$Port/"
Write-Host ""
Write-Host "  So tay chi huy NIKKE dang chay o $url" -ForegroundColor Green
Write-Host "  Thu muc: $root"
Write-Host "  Giao dien cu: ${url}?cu"
Write-Host "  Dung: Ctrl+C hoac dong cua so nay"
Write-Host ""
if (-not $KhongMo) { Start-Process $url }

function Send($ctx, [int]$code, [byte[]]$body, [string]$type) {
  $res = $ctx.Response
  $res.StatusCode = $code
  $res.ContentType = $type
  $res.AddHeader('Cache-Control', 'no-cache')
  $res.ContentLength64 = $body.Length
  if ($ctx.Request.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($body, 0, $body.Length) }
}
function Txt([string]$s) { [Text.Encoding]::UTF8.GetBytes($s) }

try {
  while ($listener.IsListening) {
    $task = $listener.GetContextAsync()
    # cho tung nua giay de Ctrl+C van dung duoc may chu
    while (-not $task.AsyncWaitHandle.WaitOne(500)) { }
    $ctx = $task.GetAwaiter().GetResult()
    $code = 200
    try {
      $path = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
      if ($path -eq '/') { $path = '/index.html' }
      $rel = $path.TrimStart('/') -replace '/', '\'
      $full = [IO.Path]::GetFullPath((Join-Path $root $rel))
      if ($full -ne $root -and -not $full.StartsWith($rootP, [StringComparison]::OrdinalIgnoreCase)) {
        $code = 403; Send $ctx 403 (Txt '403') 'text/plain; charset=utf-8'
      } else {
        if (Test-Path -LiteralPath $full -PathType Container) { $full = Join-Path $full 'index.html' }
        if (Test-Path -LiteralPath $full -PathType Leaf) {
          $ext = [IO.Path]::GetExtension($full).ToLower()
          $type = $mime[$ext]; if (-not $type) { $type = 'application/octet-stream' }
          Send $ctx 200 ([IO.File]::ReadAllBytes($full)) $type
        } else {
          $code = 404; Send $ctx 404 (Txt "404 - khong co file: $path") 'text/plain; charset=utf-8'
        }
      }
    } catch {
      $code = 500
      try { Send $ctx 500 (Txt "500 - $($_.Exception.Message)") 'text/plain; charset=utf-8' } catch { }
    } finally {
      try { $ctx.Response.OutputStream.Close() } catch { }
    }
    if ($code -ne 200) { Write-Host ("  {0} {1}" -f $code, $ctx.Request.Url.AbsolutePath) -ForegroundColor DarkYellow }
  }
} finally {
  $listener.Stop(); $listener.Close()
  Write-Host "  Da dung may chu."
}
