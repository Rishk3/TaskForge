$node = "c:\Users\rishikk\IdeaProjects\Erk\node-v22.16.0-win-x64\node.exe"
Set-Location "$PSScriptRoot\frontend"
& $node node_modules\vite\bin\vite.js
