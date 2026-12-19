/**
 * Centralized release and repository configuration for NEXORA-MATH.
 * Populate `downloadUrl`, `packageSize`, `systemRequirements`, and `repositoryUrl`
 * only with verified, published release values.
 */
export const RELEASES_CONFIG = {
  productName: 'NEXORA-MATH',
  version: '1.4',
  repositoryUrl: null,
  platforms: [
    {
      id: 'windows',
      name: 'Windows',
      icon: 'Monitor',
      subtitle: 'Desktop installer & setup package',
      available: false,
      statusLabel: 'Coming Soon',
      downloadUrl: null,
      packageSize: null,
      systemRequirements: null,
      notes: 'Windows release package will appear here once verified and published.',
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
      notes: 'Coming Soon until a native Linux build is tested and published.',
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
      notes: 'Coming Soon until a native macOS build is tested and published.',
    },
  ],
};
