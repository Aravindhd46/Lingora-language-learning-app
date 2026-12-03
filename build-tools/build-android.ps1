# Build a local Android debug APK from the existing web application.
$ErrorActionPreference = 'Stop'
function Invoke-Checked {
  param([string]$Program, [string[]]$Arguments)
  & $Program @Arguments
  if ($LASTEXITCODE -ne 0) { throw "$Program failed with exit code $LASTEXITCODE" }
}

Push-Location (Join-Path $PSScriptRoot '..')
try {
  if (!$env:ANDROID_HOME) {
    $env:ANDROID_HOME = if ($env:ANDROID_SDK_ROOT) { $env:ANDROID_SDK_ROOT } else {
      Join-Path $env:LOCALAPPDATA 'Android\Sdk'
    }
  }
  if (!(Test-Path -LiteralPath (Join-Path $env:ANDROID_HOME 'platforms\android-36\android.jar'))) {
    throw 'Install Android SDK Platform 36 in Android Studio SDK Manager, or point ANDROID_HOME at an SDK that contains it.'
  }
  if (!$env:JAVA_HOME -and !(Get-Command java.exe -ErrorAction SilentlyContinue)) {
    $jbr = Join-Path $env:ProgramFiles 'Android\Android Studio\jbr'
    if (Test-Path -LiteralPath (Join-Path $jbr 'bin\java.exe')) { $env:JAVA_HOME = $jbr }
  }
  if (!$env:JAVA_HOME -and !(Get-Command java.exe -ErrorAction SilentlyContinue)) {
    throw 'Set JAVA_HOME to the Android Studio bundled JDK (jbr) or a compatible JDK.'
  }

  $cli = 'node_modules\.bin\cap.cmd'
  if (!(Test-Path -LiteralPath $cli) -or !(Test-Path -LiteralPath 'node_modules\@capacitor\android')) {
    Invoke-Checked pnpm.cmd @('add','--save-exact','@capacitor/core@8.6.3','@capacitor/android@8.6.3','@capacitor/cli@8.6.3')
  }
  Invoke-Checked pnpm.cmd @('run','build','--mode','android')
  if (!(Test-Path -LiteralPath 'android\gradlew.bat')) {
    Invoke-Checked (Resolve-Path -LiteralPath $cli).Path @('add','android')
  }
  Invoke-Checked (Resolve-Path -LiteralPath $cli).Path @('sync','android')
  Push-Location 'android'
  try { Invoke-Checked '.\gradlew.bat' @('assembleDebug') } finally { Pop-Location }
  Get-Item -LiteralPath 'android\app\build\outputs\apk\debug\app-debug.apk'
} finally {
  Pop-Location
}
