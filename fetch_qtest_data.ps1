$headers = @{
    "Authorization" = "Bearer 22430a35-a6ed-4d49-9fcd-4c0b9b79de6c"
    "Content-Type" = "application/json"
}

$searchUrl = "https://apttus.qtestnet.com/mcp/api/projects/113924/search?searchTerm=CPQ-104665"
$response = Invoke-RestMethod -Uri $searchUrl -Headers $headers -Method Get

Write-Output "Search Results:"
$response | ConvertTo-Json -Depth 5

$req = $response.items | Where-Object { $_.object_type -eq "requirement" } | Select-Object -First 1

if ($req) {
    $reqId = $req.id
    Write-Output "`nFound Requirement ID: $reqId"
    
    $linksUrl = "https://apttus.qtestnet.com/api/v3/projects/113924/requirements/$reqId/links?type=test-cases"
    $links = Invoke-RestMethod -Uri $linksUrl -Headers $headers -Method Get
    Write-Output "`nLinks Response:"
    $links | ConvertTo-Json -Depth 5

    foreach ($link in $links) {
        $tcId = $link.dest_id
        $tcUrl = "https://apttus.qtestnet.com/api/v3/projects/113924/test-cases/$tcId"
        $tcDetails = Invoke-RestMethod -Uri $tcUrl -Headers $headers -Method Get
        Write-Output "`n--- Test Case $tcId Details ---"
        $tcDetails | ConvertTo-Json -Depth 5
    }
} else {
    Write-Output "No requirement found matching CPQ-104665"
}
