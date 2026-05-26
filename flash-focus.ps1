# Flash Model 100 via Kaleidoscope Focus protocol on COM6.
# Reads layout.json, writes keymap.custom, colormap.map, palette, led_mode.default.
# Requires Chrysalis disconnected so the serial port is free.

param(
  [string]$ComPort = "COM6",
  [string]$LayoutPath = "$PSScriptRoot\layout.json",
  [int]$LedMode = 14  # Colormap
)

$ErrorActionPreference = "Stop"

function Open-FocusPort {
  param([string]$ComPort)
  $p = New-Object System.IO.Ports.SerialPort $ComPort, 9600, None, 8, One
  $p.NewLine = "`n"
  $p.DtrEnable = $true
  $p.RtsEnable = $true
  $p.ReadTimeout = 10000
  $p.WriteTimeout = 10000
  $p.Open()
  Start-Sleep -Milliseconds 300
  $p.DiscardInBuffer()
  return $p
}

function Send-FocusCmd {
  param($SerialPort, [string]$Cmd, [int]$TimeoutSec = 15)
  $SerialPort.DiscardInBuffer()
  $SerialPort.Write("$Cmd`n")
  $sb = New-Object System.Text.StringBuilder
  $deadline = (Get-Date).AddSeconds($TimeoutSec)
  while ((Get-Date) -lt $deadline) {
    if ($SerialPort.BytesToRead -gt 0) {
      [void]$sb.Append($SerialPort.ReadExisting())
    }
    if ($sb.ToString() -match "(?m)^\.`r?$") { break }
    Start-Sleep -Milliseconds 30
  }
  return $sb.ToString().Trim().TrimEnd('.').Trim()
}

# Load JSON
$json = Get-Content $LayoutPath -Raw | ConvertFrom-Json
Write-Host "Loaded $LayoutPath ($($json.keymaps.Count) layers, $($json.palette.Count) palette entries)"

# Build keymap.custom payload
$codes = New-Object System.Collections.Generic.List[int]
foreach ($layer in $json.keymaps) {
  foreach ($key in $layer) { $codes.Add([int]$key.code) }
}
if ($codes.Count -ne 512) { throw "Expected 512 keymap codes, got $($codes.Count)" }
$keymapPayload = ($codes -join " ")

# Build colormap.map payload
$cmap = New-Object System.Collections.Generic.List[int]
foreach ($layer in $json.colormaps) {
  foreach ($idx in $layer) { $cmap.Add([int]$idx) }
}
if ($cmap.Count -ne 512) { throw "Expected 512 colormap entries, got $($cmap.Count)" }
$colormapPayload = ($cmap -join " ")

# Build palette payload (24 entries × 3 bytes RGB)
$pal = New-Object System.Collections.Generic.List[int]
foreach ($p in $json.palette) {
  $pal.Add([int]$p.r); $pal.Add([int]$p.g); $pal.Add([int]$p.b)
}
if ($pal.Count -ne 72) { throw "Expected 72 palette bytes, got $($pal.Count)" }
$palettePayload = ($pal -join " ")

Write-Host "Connecting to $ComPort..."
$sp = Open-FocusPort -ComPort $ComPort

try {
  Write-Host "Pre-flight checks..."
  $v = Send-FocusCmd -SerialPort $sp -Cmd "version"
  Write-Host "  version: '$v'"
  $oc = Send-FocusCmd -SerialPort $sp -Cmd "keymap.onlyCustom"
  Write-Host "  keymap.onlyCustom: '$oc' (need 1)"
  if ($oc.Trim() -ne "1") {
    Write-Host "  -> setting onlyCustom=1"
    Send-FocusCmd -SerialPort $sp -Cmd "keymap.onlyCustom 1" | Out-Null
  }

  Write-Host "Writing keymap.custom ($($keymapPayload.Length) chars)..."
  $r = Send-FocusCmd -SerialPort $sp -Cmd "keymap.custom $keymapPayload" -TimeoutSec 20
  Write-Host "  resp: '$r'"

  Write-Host "Writing colormap.map ($($colormapPayload.Length) chars)..."
  $r = Send-FocusCmd -SerialPort $sp -Cmd "colormap.map $colormapPayload" -TimeoutSec 20
  Write-Host "  resp: '$r'"

  Write-Host "Writing palette ($($palettePayload.Length) chars)..."
  $r = Send-FocusCmd -SerialPort $sp -Cmd "palette $palettePayload" -TimeoutSec 20
  Write-Host "  resp: '$r'"

  Write-Host "Setting led_mode.default = $LedMode (Colormap)..."
  $r = Send-FocusCmd -SerialPort $sp -Cmd "led_mode.default $LedMode"
  Write-Host "  resp: '$r'"

  Write-Host "Verifying writes..."
  $kmBack = Send-FocusCmd -SerialPort $sp -Cmd "keymap.custom" -TimeoutSec 10
  $kmBackTokens = ($kmBack -split '\s+' | Where-Object { $_ -match '^\d+$' })
  Write-Host "  keymap.custom readback: $($kmBackTokens.Count) tokens (expected 512)"
  $mismatchKeymap = 0
  for ($i = 0; $i -lt 512; $i++) {
    if ([int]$kmBackTokens[$i] -ne $codes[$i]) { $mismatchKeymap++ }
  }
  Write-Host "  keymap mismatches: $mismatchKeymap"

  $cmBack = Send-FocusCmd -SerialPort $sp -Cmd "colormap.map" -TimeoutSec 10
  $cmBackTokens = ($cmBack -split '\s+' | Where-Object { $_ -match '^\d+$' })
  Write-Host "  colormap.map readback: $($cmBackTokens.Count) tokens (expected 512)"

  $palBack = Send-FocusCmd -SerialPort $sp -Cmd "palette" -TimeoutSec 10
  $palBackTokens = ($palBack -split '\s+' | Where-Object { $_ -match '^\d+$' })
  Write-Host "  palette readback: $($palBackTokens.Count) tokens (expected 72)"

  $ledBack = Send-FocusCmd -SerialPort $sp -Cmd "led_mode.default"
  Write-Host "  led_mode.default readback: '$ledBack'"

  if ($mismatchKeymap -eq 0 -and $kmBackTokens.Count -eq 512 -and $cmBackTokens.Count -eq 512 -and $palBackTokens.Count -eq 72) {
    Write-Host "OK: all writes verified."
  } else {
    Write-Host "WARN: verification mismatches above."
  }
}
finally {
  $sp.Close()
  Write-Host "Closed $ComPort."
}
