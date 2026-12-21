<?php
$token = getenv('APIFY_TOKEN');
$ch = curl_init('https://api.apify.com/v2/acts/engineer_abz~mcp-agent-endpoint-auditor/run-sync-get-dataset-items');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ["Authorization: Bearer {$token}", 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => json_encode(['endpoints' => ['https://mcp.apify.com'], 'generateFixManifests' => true]),
]);
echo curl_exec($ch) . PHP_EOL;
