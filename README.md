# NEXORA-MATH 1.4

**An offline AI-powered mathematics assistant for Windows.**

NEXORA-MATH is a project built to make mathematical learning and problem-solving more accessible. It is designed to help students and independent learners work through mathematics problems with clear, structured, step-by-step explanations.

The goal is not just to provide an answer, but to help people understand how that answer is reached.

## Why I built NEXORA-MATH

Mathematics can be difficult when learners are given final answers without understanding the reasoning behind them. I created NEXORA-MATH to explore how locally running AI can make mathematical support more accessible, private, and available without depending on a continuous internet connection.

This project is also part of my journey in computer science, artificial intelligence, and software development.

## How it can help

- **Step-by-step explanations:** Follow the working instead of seeing only the final answer.
- **Independent learning:** Practise and review mathematical problems at your own pace.
- **Offline access:** Use the application locally after downloading and setting it up; an internet connection is needed for the initial download.
- **Learning support:** Use it as an additional study aid when revising topics and checking your understanding.

AI-generated solutions can make mistakes. Always review important calculations and use your course materials or a teacher to confirm work when necessary.

## Download NEXORA-MATH 1.4

**Current release:** [NEXORA-MATH 1.4 – Windows x64](https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE/releases/tag/v1.4)

The Windows package is approximately **2.94 GB**. The release is split into seven parts for hosting. You do not need to download and join those parts manually: use the PowerShell downloader below.

### Recommended download method (Windows)

1. Make sure you are using **64-bit Windows** and have a stable internet connection.
2. Ensure you have approximately **6 GB of free space** in your Downloads drive for the download and reconstruction process.
3. Open **Windows PowerShell**.
4. Copy and paste the complete command below, then press Enter:

```powershell
$script = Join-Path $env:TEMP 'Download-NEXORA-MATH-1.4.ps1'
irm 'https://nexora-math.vercel.app/downloads/Download-NEXORA-MATH-1.4.ps1' -OutFile $script
& $script
```

The downloader will:
- Download the seven official release parts, up to three at a time.
- Verify each part using its SHA-256 checksum.
- Reconstruct the original ZIP archive.
- Verify the completed ZIP against its expected SHA-256 checksum.
- Save the verified ZIP in your **Downloads** folder.

If a download is interrupted, run the command again. Previously downloaded parts that pass checksum verification will be reused.

### Install and run

1. Open your **Downloads** folder.
2. Extract `NEXORA-MATH-1.4-Windows-x64.zip`.
3. Open the extracted folder.
4. Run `Setup-NEXORA.bat` and follow the setup instructions.
5. Launch NEXORA-MATH using the installed application shortcut or the launch option provided by setup.

Only run the setup file from the official release package. If Windows displays a security warning, verify that you obtained the package from the official release before deciding whether to continue.

## Verify the download

The expected SHA-256 checksum for the complete ZIP is:

```
EF99228936628451C67E8C59AA86CE2E942E1B67289E906BF289EA87EBCE5AA0
```

You can independently check the ZIP in PowerShell:

```powershell
Get-FileHash "$env:USERPROFILE\Downloads\NEXORA-MATH-1.4-Windows-x64.zip" -Algorithm SHA256
```

The resulting hash should match the value above. If the downloader saved the file with the `-verified` suffix because a ZIP with the original name already existed, update the file path in the command accordingly.

## Availability

- **Windows x64:** Available in release 1.4.
- **Linux:** Native build not yet available.
- **macOS:** Native build not yet available.

## Project links

- [Download NEXORA-MATH 1.4](https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE/releases/tag/v1.4)
- [NEXORA-MATH website](https://nexora-math.vercel.app)
- [Report a bug or request an improvement](https://github.com/abbasdalhatu/NEXORA-MATH-WEBSITE/issues)

## A note to learners

NEXORA-MATH is intended as a learning assistant, not a replacement for teachers, textbooks, or your own reasoning. Try to understand each step, question results that seem incorrect, and use the tool to strengthen your mathematical skills.

---

**Built as an independent learning and software project.**
