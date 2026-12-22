# Surveillance de public/og/ et public/og/card/.
# Journalise dans scripts/og-watch.log :
#  - chaque evenement d'ecriture (creation, modification, suppression, renommage) ;
#  - chaque changement de contenu (SHA256), de taille, d'attribut lecture seule ou de presence ;
#  - chaque tentative d'ecriture refusee (audit Windows, evenement 4663) avec heure, objet,
#    acces et nom du programme.
# Ne modifie aucun fichier surveille.
# Usage normal : tache planifiee "BatLife-OgWatch" (SYSTEM), installee par scripts/og-watch-setup.ps1.

$ErrorActionPreference = "SilentlyContinue"

$root = Split-Path -Parent $PSScriptRoot
$ogDir = Join-Path $root "public\og"
$cardDir = Join-Path $ogDir "card"
$logFile = Join-Path $PSScriptRoot "og-watch.log"
$utf8 = New-Object System.Text.UTF8Encoding($false)
$pollSeconds = 10
$auditPollSeconds = 2

function Write-Log([string]$line) {
  $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss.fff"
  [System.IO.File]::AppendAllText($logFile, "[$ts] $line`r`n", $utf8)
}

function Get-ProcessSnapshot {
  $now = Get-Date
  $parts = @()
  foreach ($p in Get-Process) {
    if ($p.Id -eq $PID) { continue }
    $exe = $null
    try { $exe = $p.Path } catch {}
    $started = $null
    try { $started = $p.StartTime } catch {}
    if ($exe -and $exe -like "C:\Windows\*" -and -not ($started -and ($now - $started).TotalMinutes -lt 3)) { continue }
    if (-not $exe -and -not ($started -and ($now - $started).TotalMinutes -lt 3)) { continue }
    $when = if ($started) { $started.ToString("HH:mm:ss") } else { "?" }
    $parts += "$($p.ProcessName)($($p.Id),$when)"
  }
  return ($parts | Sort-Object -Unique) -join "; "
}

function Test-WriteDenied([string]$path) {
  try {
    $acl = Get-Acl -LiteralPath $path
    foreach ($r in $acl.Access) {
      if ($r.AccessControlType -ne "Deny") { continue }
      $sidText = ""
      try { $sidText = $r.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]).Value } catch { $sidText = $r.IdentityReference.Value }
      if ($sidText -eq "S-1-1-0" -and ([int]$r.FileSystemRights -band 2) -ne 0) { return $true }
    }
  } catch {}
  return $false
}

function Get-Fingerprints {
  $map = @{}
  foreach ($dir in @($ogDir, $cardDir)) {
    if (-not (Test-Path $dir)) { continue }
    $exts = if ($dir -eq $ogDir) { @(".jpg", ".jpeg", ".png", ".webp") } else { @(".webp", ".jpg", ".jpeg", ".png") }
    foreach ($f in Get-ChildItem -LiteralPath $dir -File) {
      if ($exts -notcontains $f.Extension.ToLowerInvariant()) { continue }
      $hash = (Get-FileHash -LiteralPath $f.FullName -Algorithm SHA256).Hash
      $protected = Test-WriteDenied $f.FullName
      $map[$f.FullName] = @{ Hash = $hash; Size = $f.Length; Protected = $protected }
    }
  }
  return $map
}

function Describe-Event($r, [string]$dir) {
  $name = $r.Name
  if (-not $name) { $name = "(dossier)" }
  $full = Join-Path $dir $name
  $kind = switch ($r.ChangeType.ToString()) {
    "Created" { "CREATION" }
    "Deleted" { "SUPPRESSION" }
    "Renamed" { "RENOMMAGE" }
    "Changed" { "ECRITURE/MODIFICATION" }
    default { $r.ChangeType.ToString() }
  }
  Write-Log "$kind | $full"
  $snap = Get-ProcessSnapshot
  Write-Log "  processus actifs: $snap"
}

$auditEventIds = @(4656, 4663)

function Test-SecurityLog {
  try {
    $null = Get-WinEvent -LogName "Security" -MaxEvents 1 -ErrorAction Stop
    return $true
  } catch { return $false }
}

$auditOk = Test-SecurityLog
$lastRec = 0
if ($auditOk) {
  try {
    $e = Get-WinEvent -LogName "Security" -MaxEvents 1 -ErrorAction Stop
    if ($e) { $lastRec = [long]$e.RecordId }
  } catch {}
}

function Format-AccessList([string]$raw) {
  $map = @{
    "%%1537" = "Suppression"; "%%1538" = "Lecture des droits"; "%%1539" = "Modification des droits";
    "%%1540" = "Prise de propriete"; "%%1541" = "Synchronisation"; "%%1542" = "Acces systeme";
    "%%1543" = "Tout autorise"; "%%1544" = "Acces complet"; "%%1545" = "Execution";
    "%%1546" = "Ecriture generique"; "%%1547" = "Lecture generique";
    "%%4416" = "Lecture des donnees"; "%%4417" = "Ecriture des donnees"; "%%4418" = "Ajout de donnees";
    "%%4419" = "Lecture attributs etendus"; "%%4420" = "Ecriture attributs etendus"; "%%4421" = "Execution";
    "%%4422" = "Suppression de fichier"; "%%4423" = "Lecture des attributs"; "%%4424" = "Ecriture des attributs"
  }
  $names = @()
  foreach ($p in (($raw -split "\s+") | Where-Object { $_ })) {
    if ($map.ContainsKey($p)) { $names += $map[$p] } else { $names += $p }
  }
  return ($names -join ", ")
}

function Get-RefusedAttempts {
  if (-not $auditOk) { return }
  try {
    $evts = Get-WinEvent -FilterHashtable @{ LogName = "Security"; Id = $auditEventIds; StartTime = (Get-Date).AddSeconds(-15) } -ErrorAction Stop
  } catch { return }
  foreach ($ev in ($evts | Sort-Object RecordId)) {
    if ([long]$ev.RecordId -le $script:lastRec) { continue }
    $script:lastRec = [long]$ev.RecordId
    $xml = [xml]$ev.ToXml()
    $data = @{}
    foreach ($n in $xml.Event.EventData.Data) { $data[$n.Name] = $n.'#text' }
    $obj = [string]$data["ObjectName"]
    if ($obj -notmatch "\\public\\og\\") { continue }
    Write-Log ("TENTATIVE D'ECRITURE REFUSEE | objet: {0} | acces: {1} | programme: {2} | PID: {3} | utilisateur: {4} | evenement: {5}" -f $obj, (Format-AccessList ([string]$data["AccessList"])), $data["ProcessName"], $data["ProcessId"], $data["SubjectUserName"], $ev.RecordId)
    Write-Log ("  processus actifs: " + (Get-ProcessSnapshot))
  }
}

Write-Log "=== Surveillance demarree (PID $PID) ==="
Write-Log "Dossiers surveilles: $ogDir ; $cardDir"
Write-Log "Sondage du contenu toutes les $pollSeconds s (SHA256 + taille + protection en ecriture)."
if ($auditOk) {
  Write-Log "Audit des echecs d'ecriture: actif. Lecture du journal Windows Securite (evenements 4656 et 4663) toutes les $auditPollSeconds s, programme et droits inclus."
} else {
  Write-Log "Audit des echecs d'ecriture: NON DISPONIBLE (droits insuffisants pour lire le journal Securite). Seules les ecritures effectives sont notees."
}

$baseline = Get-Fingerprints
Write-Log ("Depart: {0} fichiers, {1} proteges en ecriture." -f $baseline.Count, (@($baseline.Values | Where-Object { $_.Protected })).Count)

$w1 = New-Object System.IO.FileSystemWatcher
$w1.Path = $ogDir
$w1.IncludeSubdirectories = $false
$w1.NotifyFilter = [System.IO.NotifyFilters]::FileName -bor [System.IO.NotifyFilters]::LastWrite -bor [System.IO.NotifyFilters]::Size -bor [System.IO.NotifyFilters]::CreationTime -bor [System.IO.NotifyFilters]::Attributes
$w1.EnableRaisingEvents = $true

$w2 = New-Object System.IO.FileSystemWatcher
$w2.Path = $cardDir
$w2.IncludeSubdirectories = $false
$w2.NotifyFilter = $w1.NotifyFilter
$w2.EnableRaisingEvents = $true

$lastPoll = Get-Date
$lastAuditPoll = Get-Date

while ($true) {
  $r = $w1.WaitForChanged([System.IO.WatcherChangeTypes]::All, 250)
  if (-not $r.TimedOut) { Describe-Event $r $ogDir }
  $r = $w2.WaitForChanged([System.IO.WatcherChangeTypes]::All, 250)
  if (-not $r.TimedOut) { Describe-Event $r $cardDir }

  if ($auditOk -and ((Get-Date) - $lastAuditPoll).TotalSeconds -ge $auditPollSeconds) {
    $lastAuditPoll = Get-Date
    Get-RefusedAttempts
  }

  if (((Get-Date) - $lastPoll).TotalSeconds -ge $pollSeconds) {
    $lastPoll = Get-Date
    $now = Get-Fingerprints
    foreach ($path in $now.Keys) {
      $n = $now[$path]
      if (-not $baseline.ContainsKey($path)) {
        Write-Log "NOUVEAU FICHIER | $path (taille $($n.Size), protege $($n.Protected))"
        Write-Log ("  processus actifs: " + (Get-ProcessSnapshot))
      } else {
        $o = $baseline[$path]
        if ($o.Hash -ne $n.Hash) {
          Write-Log "ALERTE CONTENU MODIFIE | $path | avant: taille $($o.Size), SHA256 $($o.Hash) | apres: taille $($n.Size), SHA256 $($n.Hash)"
          Write-Log ("  processus actifs: " + (Get-ProcessSnapshot))
        }
        if ($o.Protected -ne $n.Protected) {
          Write-Log "PROTECTION ECRITURE CHANGE | $path | avant: $($o.Protected) | apres: $($n.Protected)"
          Write-Log ("  processus actifs: " + (Get-ProcessSnapshot))
        }
      }
    }
    foreach ($path in $baseline.Keys) {
      if (-not $now.ContainsKey($path)) {
        Write-Log "FICHIER DISPARU | $path"
        Write-Log ("  processus actifs: " + (Get-ProcessSnapshot))
      }
    }
    $baseline = $now
  }
}
