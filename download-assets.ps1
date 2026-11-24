$ErrorActionPreference = 'Stop'
$destination = Join-Path $PSScriptRoot 'assets\images'
$assets = @{
  'closet.webp' = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261114_023843_9fce0893-294b-4ede-8abb-5962c0f6f88a.png&w=2000&q=86'
  'red-sneaker.jpg' = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1100&q=85'
  'sand-sneaker.jpg' = 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1100&q=85'
  'white-sneaker.jpg' = 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=1100&q=85'
  'heels.jpg' = 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1100&q=85'
  'loafers.jpg' = 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1100&q=85'
  'classic-sneaker.jpg' = 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1100&q=85'
}
New-Item -ItemType Directory -Force -Path $destination | Out-Null
foreach ($entry in $assets.GetEnumerator()) {
  $assetPath = Join-Path $destination $entry.Key
  if (!(Test-Path -LiteralPath $assetPath)) {
    Invoke-WebRequest -Uri $entry.Value -OutFile $assetPath -UseBasicParsing -TimeoutSec 60
  }
  Write-Output $entry.Key
}
