/**
 * Centralized release and repository configuration for NEXORA-MATH.
 * Only verified, published release values belong here.
 */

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
      downloadCommand: `$script = Join-Path $env:TEMP 'Download-NEXORA-MATH-1.4.ps1'
irm 'https://nexora-math.vercel.app/downloads/Download-NEXORA-MATH-1.4.ps1' -OutFile $script
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $script`,
      packageSize: '2.94 GB',
      systemRequirements: '64-bit Windows',
      notes: 'Open PowerShell, copy and run the command to download the verified package. The downloader retrieves seven release parts, verifies each one, rebuilds the ZIP, and checks the final SHA-256 checksum. Then extract the ZIP and run Setup-NEXORA.bat.',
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
