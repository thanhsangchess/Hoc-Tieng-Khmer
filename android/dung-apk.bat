@echo off
rem Dung lai file APK tu ban web hien tai. Chay bang cach bam dup vao file nay.
setlocal
cd /d "%~dp0"

if not defined JAVA_HOME if exist "%ProgramFiles%\Android\Android Studio\jbr\bin\java.exe" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
if not defined ANDROID_HOME if exist "%LOCALAPPDATA%\Android\Sdk" set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"

if not defined ANDROID_HOME (
  echo Chua thay Android SDK. Hay cai Android Studio mot lan roi chay lai. Xem DOC-TOI.md.
  pause
  exit /b 1
)
if not exist keystore.properties (
  echo Thieu file keystore.properties va hoc-chu-khmer.jks trong thu muc android. Xem DOC-TOI.md.
  pause
  exit /b 1
)

call gradlew.bat assembleRelease
if errorlevel 1 (
  echo Dung APK that bai. Xem thong bao loi o tren.
  pause
  exit /b 1
)

copy /y app\build\outputs\apk\release\app-release.apk hoc-chu-khmer.apk >nul
echo.
echo Xong. File APK: %cd%\hoc-chu-khmer.apk
pause
