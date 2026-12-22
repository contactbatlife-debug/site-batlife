# Installation de la surveillance renforcee (a lancer en administrateur).
# 1. Active l'audit Windows des echecs sur la categorie "File System".
# 2. Ajoute une regle d'audit (SACL) "Echec" sur les ecritures et suppressions
#    dans public/og/ et public/og/card/, heritee par les fichiers.
# 3. Remplace le veilleur lance par l'utilisateur par une tache planifiee
#    "BatLife-OgWatch" qui tourne en SYSTEM (lecture du journal Securite).
# Ne touche a aucun autre dossier.
# Usage : powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/og-watch-setup.ps1

$ErrorActionPreference = "Stop"
$logFile = Join-Path $PSScriptRoot "og-watch-setup.log"
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Write-SetupLog([string]$line) {
  $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  Add-Content -LiteralPath $logFile -Value "[$ts] $line" -Encoding UTF8
}

try {
  $root = Split-Path -Parent $PSScriptRoot
  $ogDir = Join-Path $root "public\og"
  $cardDir = Join-Path $ogDir "card"

  $principal = New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())
  if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-SetupLog "ERREUR: pas administrateur."
    exit 1
  }

  # 1. Politique d'audit : echecs sur File System (GUID valable dans toutes les langues).
  # Force les sous-categories a remplacer l'ancienne politique par categorie.
  Set-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\Lsa" -Name "SCENoApplyLegacyAuditPolicy" -Value 1 -Type DWord -Force
  Write-SetupLog "SCENoApplyLegacyAuditPolicy = 1"
  $out = & auditpol.exe /set /subcategory:"{0CCE921D-69AE-11D9-BED3-505054503030}" /failure:enable 2>&1
  Write-SetupLog ("auditpol File System: " + ($out -join " "))
  # L'evenement 4656 des demandes de handle refusees vient de la sous-categorie "Handle Manipulation".
  $out = & auditpol.exe /set /subcategory:"{0CCE9223-69AE-11D9-BED3-505054503030}" /success:disable /failure:enable 2>&1
  Write-SetupLog ("auditpol Handle Manipulation: " + ($out -join " "))

  # 2. SACL sur les deux dossiers.
  $sid = New-Object System.Security.Principal.SecurityIdentifier("S-1-1-0")
  $rights = [System.Security.AccessControl.FileSystemRights]::WriteData -bor
            [System.Security.AccessControl.FileSystemRights]::AppendData -bor
            [System.Security.AccessControl.FileSystemRights]::Delete -bor
            [System.Security.AccessControl.FileSystemRights]::DeleteSubdirectoriesAndFiles -bor
            [System.Security.AccessControl.FileSystemRights]::WriteAttributes -bor
            [System.Security.AccessControl.FileSystemRights]::WriteExtendedAttributes -bor
            [System.Security.AccessControl.FileSystemRights]::ChangePermissions -bor
            [System.Security.AccessControl.FileSystemRights]::TakeOwnership
  $inherit = [System.Security.AccessControl.InheritanceFlags]"ContainerInherit, ObjectInherit"
  $prop = [System.Security.AccessControl.PropagationFlags]::None
  $rule = New-Object System.Security.AccessControl.FileSystemAuditRule($sid, $rights, $inherit, $prop, [System.Security.AccessControl.AuditFlags]::Failure)
  foreach ($dir in @($ogDir, $cardDir)) {
    $acl = Get-Acl -LiteralPath $dir -Audit
    # Retire une ancienne regle d'audit "Tout le monde" sur ce dossier si elle existe deja, puis ajoute.
    foreach ($old in @($acl.GetAuditRules($true, $true, [System.Security.Principal.SecurityIdentifier]))) {
      if ($old -and $old.IdentityReference -and $old.IdentityReference.Value -ne $null) {
        $osid = ""
        try { $osid = $old.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]).Value } catch { $osid = $old.IdentityReference.Value }
        if ($osid -eq "S-1-1-0") { [void]$acl.RemoveAuditRule($old) }
      }
    }
    $acl.AddAuditRule($rule)
    Set-Acl -LiteralPath $dir -AclObject $acl
    Write-SetupLog "SACL pose sur $dir"
  }

  # 2b. Les fichiers deja presents n'heritent pas toujours : SACL pose sur chacun.
  $fileRule = New-Object System.Security.AccessControl.FileSystemAuditRule($sid, $rights, [System.Security.AccessControl.InheritanceFlags]::None, [System.Security.AccessControl.PropagationFlags]::None, [System.Security.AccessControl.AuditFlags]::Failure)
  $fileCount = 0
  foreach ($file in @(Get-ChildItem -LiteralPath $ogDir -File) + @(Get-ChildItem -LiteralPath $cardDir -File)) {
    $facl = Get-Acl -LiteralPath $file.FullName -Audit
    foreach ($old in @($facl.GetAuditRules($true, $true, [System.Security.Principal.SecurityIdentifier]))) {
      if ($old -and $old.IdentityReference) {
        $osid = ""
        try { $osid = $old.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]).Value } catch { $osid = $old.IdentityReference.Value }
        if ($osid -eq "S-1-1-0") { [void]$facl.RemoveAuditRule($old) }
      }
    }
    $facl.AddAuditRule($fileRule)
    Set-Acl -LiteralPath $file.FullName -AclObject $facl
    $fileCount++
  }
  Write-SetupLog "SACL pose sur $fileCount fichiers."

  # 2c. Protection en ecriture par ACL : ACE "Refuser" pour Tout le monde.
  # L'attribut lecture seule bloque l'acces avant le controle de securite, donc sans
  # evenement d'audit. On le remplace par un refus ACL (audite) sur fichiers et dossiers.
  # On ne refuse pas WriteAttributes : il faut pouvoir retirer l'attribut lecture seule
  # et laisser le proprietaire modifier les droits plus tard.
  $fileDenyRights = [System.Security.AccessControl.FileSystemRights]::WriteData -bor
                    [System.Security.AccessControl.FileSystemRights]::AppendData -bor
                    [System.Security.AccessControl.FileSystemRights]::Delete
  $dirDenyRights = [System.Security.AccessControl.FileSystemRights]::Delete -bor
                   [System.Security.AccessControl.FileSystemRights]::DeleteSubdirectoriesAndFiles
  foreach ($dir in @($ogDir, $cardDir)) {
    $dacl = Get-Acl -LiteralPath $dir -Audit
    foreach ($old in @($dacl.Access | Where-Object { $_.AccessControlType -eq "Deny" })) {
      $osid = ""
      try { $osid = $old.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]).Value } catch { $osid = $old.IdentityReference.Value }
      if ($osid -eq "S-1-1-0") { [void]$dacl.RemoveAccessRuleSpecific($old) }
    }
    $dacl.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($sid, $dirDenyRights, [System.Security.AccessControl.InheritanceFlags]"ContainerInherit, ObjectInherit", [System.Security.AccessControl.PropagationFlags]::None, [System.Security.AccessControl.AccessControlType]::Deny)))
    Set-Acl -LiteralPath $dir -AclObject $dacl
  }
  $denyCount = 0
  foreach ($file in @(Get-ChildItem -LiteralPath $ogDir -File) + @(Get-ChildItem -LiteralPath $cardDir -File)) {
    $facl2 = Get-Acl -LiteralPath $file.FullName -Audit
    foreach ($old in @($facl2.Access | Where-Object { $_.AccessControlType -eq "Deny" })) {
      $osid = ""
      try { $osid = $old.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]).Value } catch { $osid = $old.IdentityReference.Value }
      if ($osid -eq "S-1-1-0") { [void]$facl2.RemoveAccessRuleSpecific($old) }
    }
    $facl2.AddAccessRule((New-Object System.Security.AccessControl.FileSystemAccessRule($sid, $fileDenyRights, [System.Security.AccessControl.InheritanceFlags]::None, [System.Security.AccessControl.PropagationFlags]::None, [System.Security.AccessControl.AccessControlType]::Deny)))
    Set-Acl -LiteralPath $file.FullName -AclObject $facl2
    if ($file.IsReadOnly) {
      [System.IO.File]::SetAttributes($file.FullName, ($file.Attributes -band (-bnot [System.IO.FileAttributes]::ReadOnly)))
    }
    $denyCount++
  }
  Write-SetupLog "Refus d'ecriture ACL pose sur $denyCount fichiers ; attribut lecture seule retire."

  # 3. Arrete l'ancien veilleur lance en utilisateur.
  Get-CimInstance Win32_Process | Where-Object { $_.Name -eq "powershell.exe" -and $_.CommandLine -like "*og-watch.ps1*" -and $_.CommandLine -notlike "*og-watch-setup*" } | ForEach-Object {
    Stop-Process -Id $_.ProcessId -Force
    Write-SetupLog "Ancien veilleur arrete: PID $($_.ProcessId)"
  }

  # 4. Tache planifiee SYSTEM, au demarrage, sans limite de duree.
  $action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument ('-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File "' + (Join-Path $PSScriptRoot "og-watch.ps1") + '"')
  $trigger = New-ScheduledTaskTrigger -AtStartup
  $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -ExecutionTimeLimit ([TimeSpan]::Zero) -RestartCount 3 -RestartInterval (New-TimeSpan -Minutes 1) -StartWhenAvailable
  $taskPrincipal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest
  Register-ScheduledTask -TaskName "BatLife-OgWatch" -Action $action -Trigger $trigger -Settings $settings -Principal $taskPrincipal -Force | Out-Null
  Write-SetupLog "Tache planifiee BatLife-OgWatch enregistree (SYSTEM, demarrage)."
  Start-ScheduledTask -TaskName "BatLife-OgWatch"
  Start-Sleep -Seconds 3
  $info = Get-ScheduledTaskInfo -TaskName "BatLife-OgWatch"
  $task = Get-ScheduledTask -TaskName "BatLife-OgWatch"
  Write-SetupLog ("Tache: etat=" + $task.State + " dernierResultat=" + $info.LastTaskResult)
  Write-SetupLog "OK"
  exit 0
} catch {
  Write-SetupLog ("ERREUR: " + $_.Exception.Message)
  exit 1
}
