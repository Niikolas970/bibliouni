param([string]$Action='status',[long]$Number=0,[string]$Sha='')
$ErrorActionPreference='Stop'
$lines="protocol=https`nhost=github.com`n`n" | git credential fill
$map=@{};foreach($line in $lines){$pair=$line -split '=',2;if($pair.Count -eq 2){$map[$pair[0]]=$pair[1]}}
$headers=@{Authorization=('Bearer '+$map['password']);Accept='application/vnd.github+json';'User-Agent'='BiblioUni-QA'}
$api='https://api.github.com/repos/Niikolas970/bibliouni'
function Call($path,$method='Get',$data=$null){$args=@{Uri="$api$path";Headers=$headers;Method=$method};if($null -ne $data){$args.Body=[Text.Encoding]::UTF8.GetBytes(($data|ConvertTo-Json -Depth 10));$args.ContentType='application/json; charset=utf-8'};Invoke-RestMethod @args}
if($Action -eq 'create') {Call '/pulls' 'Post' @{title='feat: completar suite de calidad BiblioUni Unidad 3';head='feature/suite-pruebas';base='develop';body='API REST, MockMvc, Postman, JaCoCo y documentacion. Validacion local: 101 pruebas sin fallos; 23 requests y 64 aserciones Newman aprobadas. Umbral de servicios: 80%.'}|Select-Object number,html_url,state}
if($Action -eq 'status'){(Call '/actions/runs?per_page=8').workflow_runs|Select-Object id,event,status,conclusion,head_branch,head_sha,html_url}
if($Action -eq 'pr'){Call "/pulls/$Number"|Select-Object number,state,mergeable,mergeable_state,merged,html_url,@{n='head_sha';e={$_.head.sha}},@{n='base_ref';e={$_.base.ref}}|ConvertTo-Json -Depth 3}
if($Action -eq 'merge'){Call "/pulls/$Number/merge" 'Put' @{merge_method='merge';sha=$Sha}|ConvertTo-Json}
if($Action -eq 'final'){Call '/pulls' 'Post' @{title='release: entregar BiblioUni Unidad 3';head='develop';base='main';body='Integra las tres unidades, API REST, pruebas automatizadas y evidencias de calidad. Mantener abierto: fusion a main pendiente de autorizacion expresa.'}|Select-Object number,html_url,state}
if($Action -eq 'artifacts'){(Call "/actions/runs/$Number/artifacts").artifacts|Select-Object id,name,size_in_bytes,expired,archive_download_url}

if($Action -eq 'evidence') {
 $dir='docs/pruebas/evidencias/unidad3/ci';New-Item -ItemType Directory -Force $dir|Out-Null
 $run=Call "/actions/runs/$Number"; $artifacts=Call "/actions/runs/$Number/artifacts"
 $run|ConvertTo-Json -Depth 20|Set-Content -Encoding UTF8 "$dir/run-$Number.json"
 $artifacts|ConvertTo-Json -Depth 10|Set-Content -Encoding UTF8 "$dir/artifacts-$Number.json"
 $pr6=Call '/pulls/6';$pr7=Call '/pulls/7';@($pr6,$pr7)|ConvertTo-Json -Depth 20|Set-Content -Encoding UTF8 "$dir/pull-requests.json"
 $artifacts.artifacts|Select-Object id,name,expired,size_in_bytes
}
