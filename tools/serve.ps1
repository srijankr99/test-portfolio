<#
  serve.ps1 - tiny static file server for local preview. No installs needed.

  Run from anywhere:
    powershell -ExecutionPolicy Bypass -File tools/serve.ps1

  Then open http://localhost:5173  (press Ctrl+C to stop).
  Optional: -Port 8080 to use another port.
#>
param([int]$Port = 5173)

$root   = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$prefix = "http://localhost:$Port/"

$mime = @{
  '.html'  = 'text/html; charset=utf-8'
  '.css'   = 'text/css; charset=utf-8'
  '.js'    = 'text/javascript; charset=utf-8'
  '.mjs'   = 'text/javascript; charset=utf-8'
  '.json'  = 'application/json; charset=utf-8'
  '.svg'   = 'image/svg+xml'
  '.png'   = 'image/png'
  '.jpg'   = 'image/jpeg'
  '.jpeg'  = 'image/jpeg'
  '.webp'  = 'image/webp'
  '.ico'   = 'image/x-icon'
  '.woff2' = 'font/woff2'
  '.txt'   = 'text/plain; charset=utf-8'
  '.md'    = 'text/markdown; charset=utf-8'
  '.mp4'   = 'video/mp4'
  '.pdf'   = 'application/pdf'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
try { $listener.Start() }
catch {
  Write-Host "Could not start on $prefix - is another server already running? ($($_.Exception.Message))" -ForegroundColor Red
  exit 1
}

Write-Host "Serving $root"
Write-Host "Open $prefix   (Ctrl+C to stop)" -ForegroundColor Green

function Send-Text($ctx, [int]$code, [string]$text) {
  $bytes = [System.Text.Encoding]::UTF8.GetBytes($text)
  $ctx.Response.StatusCode = $code
  $ctx.Response.ContentType = 'text/html; charset=utf-8'
  $ctx.Response.ContentLength64 = $bytes.Length
  $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
}

try {
  while ($listener.IsListening) {
    # Poll with a short wait so Ctrl+C can interrupt the loop.
    $task = $listener.GetContextAsync()
    while (-not $task.AsyncWaitHandle.WaitOne(200)) { }
    $ctx = $task.GetAwaiter().GetResult()

    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath)
      if ($rel.EndsWith('/')) { $rel += 'index.html' }
      $file = [System.IO.Path]::GetFullPath((Join-Path $root $rel.TrimStart('/')))

      # Never serve anything outside the project folder.
      $inRoot = $file.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)

      if ($inRoot -and (Test-Path -LiteralPath $file -PathType Leaf)) {
        $ext   = [System.IO.Path]::GetExtension($file).ToLower()
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $type  = $mime[$ext]
        if (-not $type) { $type = 'application/octet-stream' }
        $ctx.Response.StatusCode = 200
        $ctx.Response.ContentType = $type
        $ctx.Response.Headers.Add('Cache-Control', 'no-cache')
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        Write-Host "200 $rel"
      } else {
        Send-Text $ctx 404 "<h1>404 Not found</h1><p>$([System.Net.WebUtility]::HtmlEncode($rel))</p>"
        Write-Host "404 $rel" -ForegroundColor Yellow
      }
    } catch {
      try { Send-Text $ctx 500 '<h1>500 Server error</h1>' } catch { }
      Write-Host "500 $($_.Exception.Message)" -ForegroundColor Red
    } finally {
      $ctx.Response.OutputStream.Close()
    }
  }
}
finally {
  $listener.Stop()
  $listener.Close()
  Write-Host 'Server stopped.'
}
