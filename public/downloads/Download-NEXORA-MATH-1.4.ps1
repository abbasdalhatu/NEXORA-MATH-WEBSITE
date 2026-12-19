# NEXORA-MATH 1.4 Windows x64 downloader
# Downloads the official GitHub release parts, verifies each part,
# reconstructs the ZIP, and verifies the final archive.
# No administrator rights or third-party software are required.

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

$releaseBase = 'https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE/releases/download/v1.4'
$archiveName = 'NEXORA-MATH-1.4-Windows-x64.zip'
$expectedArchiveHash = 'EF99228936628451C67E8C59AA86CE2E942E1B67289E906BF289EA87EBCE5AA0'

$parts = @(
    @{ Name = "$archiveName.part01"; Hash = 'CC5A084D253EC47E3A365CB994673AEA7DE71F83729D4EC46729164992C248A' },
    @{ Name = "$archiveName.part02"; Hash = '6D5A1B9D7A7A6374802AD806B7474DE1BBB0B0327ED4EB4E92F53AE05393FA4C' },
    @{ Name = "$archiveName.part03"; Hash = '2C0BAB26909B9CC0D78DC59C19B4F2F8C46EF6DD5CB680E12F3E5FA8E9EDC12C' },
    @{ Name = "$archiveName.part04"; Hash = '8248C99F5AFFA5347A6B590F6D709C8F1E194ECF75AD687B00A7621CDB46E429' },
    @{ Name = "$archiveName.part05"; Hash = '9334D8BA48BA235CAEB2A2D45D8A67CC8C048B5CE95465387916D2F31DAC1917' },
    @{ Name = "$archiveName.part06"; Hash = '95E4C091EADDB52183670224E4CA4103099B678B1C749BF3DDC2E93EDC9C86BB' },
    @{ Name = "$archiveName.part07"; Hash = '9B6424AD910071C7F0D505109A15160F9FF464E7201759CFD6EA23D069D49045' }
)

try {
    [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
    $downloadRoot = Join-Path ([Environment]::GetFolderPath('UserProfile')) 'Downloads'
    $workDir = Join-Path $downloadRoot 'NEXORA-MATH-1.4-Download'
    $outputZip = Join-Path $downloadRoot $archiveName
    if (Test-Path -LiteralPath $outputZip) {
        $outputZip = Join-Path $downloadRoot 'NEXORA-MATH-1.4-Windows-x64-verified.zip'
    }
    if (Test-Path -LiteralPath $outputZip) {
        throw "A verified output file already exists at $outputZip. Move or rename it before running the downloader again."
    }

    if (-not (Test-Path -LiteralPath $downloadRoot)) {
        New-Item -ItemType Directory -Path $downloadRoot -Force | Out-Null
    }
    New-Item -ItemType Directory -Path $workDir -Force | Out-Null

    Write-Host ''
    Write-Host 'NEXORA-MATH 1.4 downloader' -ForegroundColor Cyan
    $maxConcurrentDownloads = 3
    Write-Host "Downloading and verifying seven release parts ($maxConcurrentDownloads at a time)..." -ForegroundColor Cyan
    Write-Host 'A stable internet connection and about 6 GB of temporary free disk space are recommended.'
    Write-Host 'Verified parts from an earlier run will be reused.'
    Write-Host ''

    $pendingParts = @()
    for ($i = 0; $i -lt $parts.Count; $i++) {
        $part = $parts[$i]
        $partPath = Join-Path $workDir $part.Name
        $valid = $false

        if (Test-Path -LiteralPath $partPath) {
            $existingHash = (Get-FileHash -LiteralPath $partPath -Algorithm SHA256).Hash
            if ($existingHash -eq $part.Hash) {
                $valid = $true
                Write-Host "Part $($i + 1)/7 already downloaded and verified." -ForegroundColor Green
            }
            else {
                Remove-Item -LiteralPath $partPath -Force
            }
        }

        if (-not $valid) {
            $pendingParts += [pscustomobject]@{
                Index = $i + 1
                Name = $part.Name
                Hash = $part.Hash
                Path = $partPath
                Url = "$releaseBase/$($part.Name)"
            }
        }
    }

    for ($offset = 0; $offset -lt $pendingParts.Count; $offset += $maxConcurrentDownloads) {
        $batch = @($pendingParts | Select-Object -Skip $offset -First $maxConcurrentDownloads)
        $jobs = @()

        foreach ($item in $batch) {
            $jobs += Start-Job -ArgumentList $item.Url, $item.Path, $item.Hash, $item.Index -ScriptBlock {
                param($url, $path, $expectedHash, $partNumber)
                $ErrorActionPreference = 'Stop'
                $ProgressPreference = 'SilentlyContinue'
                [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

                for ($attempt = 1; $attempt -le 3; $attempt++) {
                    try {
                        Write-Output "Downloading part $partNumber/7 (attempt $attempt of 3)..."
                        Invoke-WebRequest -Uri $url -OutFile $path -UseBasicParsing
                        $actualHash = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash
                        if ($actualHash -ne $expectedHash) {
                            throw "SHA-256 checksum mismatch for part $partNumber."
                        }
                        Write-Output "Part $partNumber/7 downloaded and verified."
                        return
                    }
                    catch {
                        if (Test-Path -LiteralPath $path) {
                            Remove-Item -LiteralPath $path -Force
                        }
                        if ($attempt -eq 3) {
                            throw "Part $partNumber/7 failed after three attempts: $($_.Exception.Message)"
                        }
                        Start-Sleep -Seconds (2 * $attempt)
                    }
                }
            }
        }

        try {
            Wait-Job -Job $jobs | Out-Null
            foreach ($job in $jobs) {
                $jobOutput = Receive-Job -Job $job -ErrorAction SilentlyContinue
                if ($job.State -ne 'Completed') {
                    $reason = $job.ChildJobs[0].JobStateInfo.Reason
                    if ($reason) { throw $reason.Message }
                    throw "A parallel download job failed (job state: $($job.State))."
                }
                foreach ($line in $jobOutput) {
                    Write-Host "$line" -ForegroundColor Green
                }
            }
        }
        finally {
            if ($jobs.Count -gt 0) {
                Remove-Job -Job $jobs -Force -ErrorAction SilentlyContinue
            }
        }
    }

    Write-Host ''
    Write-Host 'All seven parts verified. Reconstructing the ZIP...' -ForegroundColor Cyan
    $outputStream = [System.IO.File]::Open($outputZip, [System.IO.FileMode]::CreateNew, [System.IO.FileAccess]::Write, [System.IO.FileShare]::None)
    try {
        $buffer = New-Object byte[] (4MB)
        foreach ($part in $parts) {
            $partPath = Join-Path $workDir $part.Name
            $inputStream = [System.IO.File]::OpenRead($partPath)
            try {
                while (($read = $inputStream.Read($buffer, 0, $buffer.Length)) -gt 0) {
                    $outputStream.Write($buffer, 0, $read)
                }
            }
            finally {
                $inputStream.Dispose()
            }
        }
    }
    finally {
        $outputStream.Dispose()
    }

    Write-Host 'Verifying the reconstructed ZIP...' -ForegroundColor Cyan
    $finalHash = (Get-FileHash -LiteralPath $outputZip -Algorithm SHA256).Hash
    if ($finalHash -ne $expectedArchiveHash) {
        throw "Final ZIP checksum mismatch. The archive was not accepted. Expected $expectedArchiveHash; received $finalHash."
    }

    Remove-Item -LiteralPath $workDir -Recurse -Force
    Write-Host ''
    Write-Host 'SUCCESS: NEXORA-MATH 1.4 ZIP downloaded and verified.' -ForegroundColor Green
    Write-Host "File: $outputZip"
    Write-Host 'You can now extract the ZIP and run Setup-NEXORA.bat.'
    Write-Host ''
    Read-Host 'Press Enter to close'
}
catch {
    Write-Host ''
    Write-Host "DOWNLOAD FAILED: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host 'You can run this downloader again. Parts that already passed verification will be reused.'
    Write-Host ''
    Read-Host 'Press Enter to close'
    exit 1
}
