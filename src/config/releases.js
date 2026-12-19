/**
 * Centralized release and repository configuration for NEXORA-MATH.
 * Only verified, published release values belong here.
 */
const windowsParts = [
  'NEXORA-MATH-1.4-Windows-x64.zip.part01',
  'NEXORA-MATH-1.4-Windows-x64.zip.part02',
  'NEXORA-MATH-1.4-Windows-x64.zip.part03',
  'NEXORA-MATH-1.4-Windows-x64.zip.part04',
  'NEXORA-MATH-1.4-Windows-x64.zip.part05',
  'NEXORA-MATH-1.4-Windows-x64.zip.part06',
  'NEXORA-MATH-1.4-Windows-x64.zip.part07',
];

const windowsDownloadCommand = String.raw\`$ErrorActionPreference = 'Stop'
$release = 'https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE/releases/download/v1.4'
$parts = @(
  'NEXORA-MATH-1.4-Windows-x64.zip.part01',
  'NEXORA-MATH-1.4-Windows-x64.zip.part02',
  'NEXORA-MATH-1.4-Windows-x64.zip.part03',
  'NEXORA-MATH-1.4-Windows-x64.zip.part04',
  'NEXORA-MATH-1.4-Windows-x64.zip.part05',
  'NEXORA-MATH-1.4-Windows-x64.zip.part06',
  'NEXORA-MATH-1.4-Windows-x64.zip.part07'
)
$expectedSizes = @(471859200, 471859200, 471859200, 471859200, 471859200, 471859200, 323615260)
$folder = Join-Path $PWD 'NEXORA-MATH-1.4-download'
New-Item -ItemType Directory -Path $folder -Force | Out-Null

for ($i = 0; $i -lt $parts.Count; $i++) {
  $partPath = Join-Path $folder $parts[$i]
  if ((Test-Path -LiteralPath $partPath) -and (Get-Item -LiteralPath $partPath).Length -eq $expectedSizes[$i]) {
    Write-Host "Already downloaded: $($parts[$i])"
    continue
  }
  Write-Host "Downloading $($parts[$i])..."
  Invoke-WebRequest -Uri "$release/$($parts[$i])" -OutFile $partPath
  if ((Get-Item -LiteralPath $partPath).Length -ne $expectedSizes[$i]) {
    throw "Download size check failed for $($parts[$i]). Run the command again."
  }
}

$zipPath = Join-Path $folder 'NEXORA-MATH-1.4-Windows-x64.zip'
$output = [System.IO.File]::Open($zipPath, [System.IO.FileMode]::Create)
try {
  foreach ($part in $parts) {
    $input = [System.IO.File]::OpenRead((Join-Path $folder $part))
    try { $input.CopyTo($output) } finally { $input.Dispose() }
  }
} finally {
  $output.Dispose()
}

$actualHash = (Get-FileHash -LiteralPath $zipPath -Algorithm SHA256).Hash
$expectedHash = 'EF99228936628451C67E8C59AA86CE2E942E1B67289E906BF289EA87EBCE5AA0'
if ($actualHash -ne $expectedHash) {
  throw "SHA-256 verification FAILED. Expected $expectedHash but received $actualHash. Do not use this archive."
}
Write-Host 'SHA-256 verification passed.' -ForegroundColor Green

$extractPath = Join-Path $folder 'NEXORA-MATH-1.4'
Expand-Archive -LiteralPath $zipPath -DestinationPath $extractPath -Force
Write-Host "NEXORA-MATH 1.4 extracted to: $extractPath" -ForegroundColor Green
Start-Process explorer.exe -ArgumentList $extractPath\`;

export const RELEASES_CONFIG = {
  productName: 'NEXORA-MATH',
  version: '1.4',
  repositoryUrl: 'https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE',
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      icon: 'Monitor',
      subtitle: 'Windows x64 desktop package',
      available: true,
      statusLabel: 'Available',
      downloadUrl: null,
      downloadCommand: windowsDownloadCommand,
      packageSize: '2.94 GB',
      systemRequirements: '64-bit Windows',
      notes: 'Run the PowerShell command to download all seven parts, rebuild the ZIP, verify its SHA-256 checksum, and extract the application.',
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: 'Terminal',
      subtitle: 'Native Linux build',
      available: false,
      statusLabel: 'Coming Soon',
      downloadUrl: null,
      packageSize: null,
      systemRequirements: null,
      notes: 'A native Linux build is not yet available. The Windows package is not a Linux build.',
    },
    {
      id: 'macos',
      name: 'macOS',
      icon: 'Laptop',
      subtitle: 'Native macOS build',
      available: false,
      statusLabel: 'Coming Soon',
      downloadUrl: null,
      packageSize: null,
      systemRequirements: null,
      notes: 'A native macOS build is not yet available. The Windows package is not a macOS build.',
    },
  ],
};
