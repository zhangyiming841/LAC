$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$javaHome = "C:\Users\ym199\AppData\Local\Programs\OpenJDK\jdk-17"
$androidSdkRoot = "C:\Users\ym199\AppData\Local\Android\Sdk"
$avdName = "Pixel_8_API_35"
$packageName = "com.anonymous.physics_lac_v1app"
$activityName = ".MainActivity"
$metroPort = 8081

function Require-Path {
    param(
        [string]$Path,
        [string]$Label
    )

    if (-not (Test-Path $Path)) {
        throw "$Label not found: $Path"
    }
}

function Test-TcpPort {
    param([int]$Port)

    $result = Test-NetConnection -ComputerName "127.0.0.1" -Port $Port -InformationLevel Quiet -WarningAction SilentlyContinue
    return [bool]$result
}

Require-Path -Path $javaHome -Label "JAVA_HOME"
Require-Path -Path $androidSdkRoot -Label "Android SDK"

$emulatorExe = Join-Path $androidSdkRoot "emulator\emulator.exe"
$adbExe = Join-Path $androidSdkRoot "platform-tools\adb.exe"
$localProperties = Join-Path $projectRoot "android\local.properties"

Require-Path -Path $emulatorExe -Label "Android emulator"
Require-Path -Path $adbExe -Label "ADB"

$env:JAVA_HOME = $javaHome
$env:ANDROID_HOME = $androidSdkRoot
$env:ANDROID_SDK_ROOT = $androidSdkRoot
$env:PATH = "$javaHome\bin;$env:PATH"

if (-not (Test-Path $localProperties)) {
    $sdkDir = $androidSdkRoot -replace "\\", "\\"
    "sdk.dir=$sdkDir" | Set-Content -Path $localProperties -Encoding ASCII
}

Write-Host ""
Write-Host "1/4 Checking Android emulator..."
$devicesOutput = & $adbExe devices
$emulatorRunning = $devicesOutput -match "emulator-\d+\s+device"

if (-not $emulatorRunning) {
    Write-Host "Starting emulator $avdName ..."
    Start-Process -FilePath $emulatorExe -ArgumentList "-avd $avdName"

    $connected = $false
    for ($i = 0; $i -lt 60; $i++) {
        Start-Sleep -Seconds 5
        $devicesOutput = & $adbExe devices
        if ($devicesOutput -match "emulator-\d+\s+device") {
            $connected = $true
            break
        }
    }

    if (-not $connected) {
        throw "Emulator did not come online in time."
    }
}

Write-Host "2/4 Checking Metro on port $metroPort..."
if (-not (Test-TcpPort -Port $metroPort)) {
    $metroCommand = '$env:CI=''1''; npx expo start --offline --port 8081'
    Start-Process -FilePath "powershell.exe" -ArgumentList "-NoExit", "-Command", $metroCommand -WorkingDirectory $projectRoot

    $metroReady = $false
    for ($i = 0; $i -lt 24; $i++) {
        Start-Sleep -Seconds 5
        if (Test-TcpPort -Port $metroPort) {
            $metroReady = $true
            break
        }
    }

    if (-not $metroReady) {
        throw "Metro did not start on port $metroPort."
    }
} else {
    Write-Host "Metro is already running."
}

Write-Host "3/4 Building or reusing the Android app..."
$packageInstalled = (& $adbExe shell pm list packages) -match $packageName

if (-not $packageInstalled) {
    Push-Location $projectRoot
    try {
        & npm run android -- --no-install
        if ($LASTEXITCODE -ne 0) {
            throw "npm run android failed."
        }
    }
    finally {
        Pop-Location
    }
} else {
    Write-Host "App is already installed."
}

Write-Host "4/4 Launching the app..."
& $adbExe reverse "tcp:$metroPort" "tcp:$metroPort" | Out-Null
& $adbExe shell am start -n "$packageName/$activityName" | Out-Null

Write-Host ""
Write-Host "App started. If a new Metro window opened, keep it running."
