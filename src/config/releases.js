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
      downloadUrl: 'https://drive.google.com/uc?export=download&id=1vhPc-0iAdLCcLv-TnsJY_5hqLU-tK8hH',
      downloadCommand: null,
      packageSize: '2.94 GB',
      systemRequirements: '64-bit Windows',
      notes: 'Download the ZIP package, extract it, then run Setup-NEXORA.bat to install NEXORA-MATH 1.4.',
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
