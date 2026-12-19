param([switch] $NoBrowser)

$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$runtime = Join-Path $root '.rag-runtime'
$askUrl = 'http://127.0.0.1:3000/ask'
$apiUrl = 'http://127.0.0.1:8000'
$modelUrl = 'http://127.0.0.1:11434'
$launchFile = Join-Path $runtime 'preview.json'
$started = [System.Collections.Generic.List[System.Diagnostics.Process]]::new()

function Get-Listener([int] $port) {
    @(Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) |
        Select-Object -First 1
}

function Start-LocalService([string] $name, [string] $file, [string[]] $arguments) {
    $process = Start-Process -FilePath $file -ArgumentList $arguments -WorkingDirectory $root -PassThru `
        -WindowStyle Hidden -RedirectStandardOutput (Join-Path $runtime "launcher-$name.out.log") `
        -RedirectStandardError (Join-Path $runtime "launcher-$name.err.log")
    $started.Add($process)
    return $process
}

function Wait-LocalService([string] $name, [scriptblock] $check, $process) {
    $limit = (Get-Date).AddSeconds(75)
    do {
        if ($process -and $process.HasExited) {
            throw "$name exited during startup. See the launcher logs in $runtime."
        }
        try {
            if (& $check) { return }
        } catch {
            # An open port can precede HTTP readiness.
        }
        Start-Sleep -Milliseconds 500
    } while ((Get-Date) -lt $limit)
    throw "$name did not become ready. Check for a port conflict and review the logs in $runtime."
}

try {
    $python = Join-Path $root '.venv\Scripts\python.exe'
    $next = Join-Path $root 'node_modules\next\dist\bin\next'
    $ollama = Join-Path $runtime 'ollama.exe'
    $models = Join-Path $runtime 'models'
    $node = Get-Command node.exe -ErrorAction SilentlyContinue
    if (-not $node -or -not (Test-Path -LiteralPath $next -PathType Leaf)) {
        throw "Node.js or project dependencies are missing. Follow README.md and run npm ci."
    }
    if (-not (Test-Path -LiteralPath $python -PathType Leaf)) {
        throw "The Python virtual environment is missing. Follow the Windows setup in README.md."
    }
    New-Item -ItemType Directory -Path $runtime -Force | Out-Null

    $env:NYAYA_BACKEND_URL = $apiUrl
    $env:NYAYA_OLLAMA_URL = $modelUrl
    $env:NYAYA_OLLAMA_MODEL = 'qwen3:8b'
    $env:OLLAMA_HOST = '127.0.0.1:11434'
    $env:OLLAMA_NO_CLOUD = '1'
    $env:OLLAMA_VULKAN = '0'
    $env:CUDA_VISIBLE_DEVICES = '-1'

    Write-Host 'Starting or checking Ollama...'
    $modelProcess = $null
    if (-not (Get-Listener 11434)) {
        if (Test-Path -LiteralPath $ollama -PathType Leaf) {
            $env:OLLAMA_MODELS = $models
        } else {
            $installedOllama = Get-Command ollama.exe -ErrorAction SilentlyContinue
            if (-not $installedOllama) { throw "Ollama is missing. See README.md for setup." }
            $ollama = $installedOllama.Source
        }
        $modelProcess = Start-LocalService 'model' $ollama @('serve')
    }
    Wait-LocalService 'Ollama on port 11434' {
        $null -ne (Invoke-RestMethod "$modelUrl/api/tags" -TimeoutSec 2 -ErrorAction Stop)
    } $modelProcess
    $availableModels = (Invoke-RestMethod "$modelUrl/api/tags" -TimeoutSec 3).models
    if ($availableModels.name -notcontains 'qwen3:8b') {
        throw "The qwen3:8b model is missing from the active Ollama installation. Follow the model setup in README.md."
    }

    Write-Host 'Starting or checking the Python API...'
    $apiProcess = $null
    if (-not (Get-Listener 8000)) {
        $apiProcess = Start-LocalService 'api' $python @('-m', 'uvicorn', 'backend.api:app', '--host', '127.0.0.1', '--port', '8000')
    }
    Wait-LocalService 'NyayaGuide API on port 8000' {
        (Invoke-RestMethod "$apiUrl/openapi.json" -TimeoutSec 2 -ErrorAction Stop).info.title -like 'NyayaGuide*'
    } $apiProcess

    Write-Host 'Starting or checking the web app...'
    $webProcess = $null
    if (-not (Get-Listener 3000)) {
        $nextMode = if (Test-Path -LiteralPath (Join-Path $root '.next\BUILD_ID')) { 'start' } else { 'dev' }
        $webProcess = Start-LocalService 'web' $node.Source @('.\node_modules\next\dist\bin\next', $nextMode, '--hostname', '127.0.0.1', '--port', '3000')
    }
    Wait-LocalService 'NyayaGuide web app on port 3000' {
        (Invoke-WebRequest $askUrl -UseBasicParsing -TimeoutSec 8 -ErrorAction Stop).Content -match '<title>NyayaGuide'
    } $webProcess

    @{
        base = 'http://127.0.0.1:3000'
        apiPort = 8000
        webPid = (Get-Listener 3000).OwningProcess
        apiPid = (Get-Listener 8000).OwningProcess
        modelPid = (Get-Listener 11434).OwningProcess
    } | ConvertTo-Json | Set-Content -LiteralPath $launchFile -Encoding Ascii

    Write-Host "NyayaGuide is ready at $askUrl"
    if (-not $NoBrowser) {
        try { Start-Process $askUrl } catch { Write-Warning "Open $askUrl in your browser." }
    }
} catch {
    foreach ($process in $started) {
        if (-not $process.HasExited) { Stop-Process -InputObject $process -ErrorAction SilentlyContinue }
    }
    [Console]::Error.WriteLine($_.Exception.Message)
    exit 1
}
