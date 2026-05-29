$env:JAVA_HOME = "C:\Program Files\Java\jdk-23"
$env:PATH = "C:\Program Files\Java\jdk-23\bin;C:\Program Files\apache-maven-3.9.9\bin;$env:PATH"
Set-Location "$PSScriptRoot\backend"
mvn spring-boot:run
