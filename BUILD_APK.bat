@echo off
setlocal
where gradle >nul 2>nul
if errorlevel 1 (
  echo Gradle was not found. Install Gradle 8.9 or use the GitHub Actions workflow in README.md.
  exit /b 1
)
gradle --no-daemon assembleDebug
if errorlevel 1 exit /b 1
echo.
echo APK created at: app\build\outputs\apk\debug\app-debug.apk
endlocal
