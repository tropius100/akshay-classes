param(
  [int]$Port = 8080
)

$ErrorActionPreference = 'Stop'
$Root = [System.IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\', '/')

$MimeTypes = @{
  '.html'        = 'text/html; charset=utf-8'
  '.htm'         = 'text/html; charset=utf-8'
  '.css'         = 'text/css; charset=utf-8'
  '.js'          = 'application/javascript; charset=utf-8'
  '.mjs'         = 'application/javascript; charset=utf-8'
  '.json'        = 'application/json; charset=utf-8'
  '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.svg'         = 'image/svg+xml'
  '.png'         = 'image/png'
  '.jpg'         = 'image/jpeg'
  '.jpeg'        = 'image/jpeg'
  '.gif'         = 'image/gif'
  '.webp'        = 'image/webp'
  '.ico'         = 'image/x-icon'
  '.woff'        = 'font/woff'
  '.woff2'       = 'font/woff2'
  '.ttf'         = 'font/ttf'
  '.txt'         = 'text/plain; charset=utf-8'
}

$listener = $null
$boundPort = $Port

for ($offset = 0; $offset -le 10; $offset++) {
  $candidatePort = $Port + $offset
  $testListener = New-Object System.Net.HttpListener
  $testListener.Prefixes.Add("http://localhost:$candidatePort/")
  try {
    $testListener.Start()
    $listener = $testListener
    $boundPort = $candidatePort
    break
  } catch {
    $testListener.Close()
  }
}

if ($null -eq $listener) {
  Write-Error "Could not bind to localhost on ports $Port..$($Port + 10)."
  exit 1
}

$url = "http://localhost:$boundPort/"
Write-Host "Akshay Classes website running at $url" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server."

try {
  Start-Process $url | Out-Null
} catch {
  # Ignore if browser auto-open is unavailable
}

try {
  while ($listener.IsListening) {
    $asyncResult = $listener.BeginGetContext($null, $null)
    while (-not $asyncResult.AsyncWaitHandle.WaitOne(200)) {
      if (-not $listener.IsListening) { break }
    }
    if (-not $listener.IsListening) { break }

    $context = $listener.EndGetContext($asyncResult)
    $request = $context.Request
    $response = $context.Response

    try {
      $reqPath = [System.Uri]::UnescapeDataString($request.Url.AbsolutePath)
      if ([string]::IsNullOrWhiteSpace($reqPath) -or $reqPath -eq '/') {
        $reqPath = '/index.html'
      }

      $relPath = $reqPath.TrimStart('/').Replace('/', [System.IO.Path]::DirectorySeparatorChar)
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $relPath))

      if (-not ($fullPath.Equals($Root, [System.StringComparison]::OrdinalIgnoreCase) -or $fullPath.StartsWith("$Root$([System.IO.Path]::DirectorySeparatorChar)", [System.StringComparison]::OrdinalIgnoreCase))) {
        $response.StatusCode = 403
        $response.Close()
        continue
      }

      if (Test-Path -LiteralPath $fullPath -PathType Container) {
        $fullPath = Join-Path $fullPath 'index.html'
      }

      if (-not (Test-Path -LiteralPath $fullPath -PathType Leaf)) {
        $response.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $response.ContentType = 'text/plain; charset=utf-8'
        $response.ContentLength64 = $notFound.Length
        $response.OutputStream.Write($notFound, 0, $notFound.Length)
        $response.Close()
        continue
      }

      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      if ($MimeTypes.ContainsKey($ext)) {
        $response.ContentType = $MimeTypes[$ext]
      } else {
        $response.ContentType = 'application/octet-stream'
      }

      $bytes = [System.IO.File]::ReadAllBytes($fullPath)
      $response.StatusCode = 200
      $response.ContentLength64 = $bytes.Length
      $response.OutputStream.Write($bytes, 0, $bytes.Length)
      $response.Close()
    } catch {
      try {
        $response.StatusCode = 500
        $response.Close()
      } catch {}
    }
  }
} finally {
  if ($listener.IsListening) {
    $listener.Stop()
  }
  $listener.Close()
}
