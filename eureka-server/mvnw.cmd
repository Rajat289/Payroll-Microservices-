@REM Maven Wrapper script for Windows
@REM Downloaded from https://github.com/apache/maven-wrapper

@IF "%__MVNW_ARG0_NAME__%"=="" (SET __MVNW_ARG0_NAME__=%~nx0)
@SET __MVNW_CMD__=
@SET __MVNW_ERROR__=
@SET __MVNW_PSMODULEP_SAVE=%PSModulePath%
@SET PSModulePath=
@FOR /F "usebackq tokens=1* delims==" %%A IN (`powershell -noprofile "& {$scriptDir='%~dp0telerik'; $archiveFile='%~dp0telerik'; $distributionUrl=(Get-Content -Raw '%~dp0.mvn\wrapper\maven-wrapper.properties' | ConvertFrom-StringData).distributionUrl; $distributionUrlName=[System.IO.Path]::GetFileName($distributionUrl); $wrapperJarPath='%~dp0.mvn\wrapper\maven-wrapper.jar'; $mavenHome='%USERPROFILE%\.m2\wrapper\dists\' + $distributionUrlName.Replace('.zip',''); if (Test-Path \"$mavenHome\bin\mvn.cmd\") { echo \"__MVNW_CMD__=$mavenHome\bin\mvn.cmd\" } else { $null = New-Item -ItemType Directory -Force -Path $mavenHome; try { (New-Object System.Net.WebClient).DownloadFile($distributionUrl, \"$mavenHome.zip\"); Expand-Archive \"$mavenHome.zip\" $mavenHome -Force; Remove-Item \"$mavenHome.zip\"; $innerDir = Get-ChildItem $mavenHome -Directory | Select-Object -First 1; if ($innerDir) { Get-ChildItem $innerDir.FullName | Move-Item -Destination $mavenHome -Force; Remove-Item $innerDir.FullName -Recurse -Force }; echo \"__MVNW_CMD__=$mavenHome\bin\mvn.cmd\" } catch { echo \"__MVNW_ERROR__=Error: Failed to download Maven distribution from $distributionUrl\" } }}"`) DO @SET "%%A=%%B"
@SET PSModulePath=%__MVNW_PSMODULEP_SAVE%

@IF NOT "%__MVNW_ERROR__%"=="" (
   @ECHO %__MVNW_ERROR__%
   @EXIT /B 1
)

@IF "%__MVNW_CMD__%"=="" (
   @ECHO Error: Could not find or download Maven.
   @EXIT /B 1
)

@"%__MVNW_CMD__%" %*
