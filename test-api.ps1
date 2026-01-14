# Neural Vogue API Test Script
# Run this script in PowerShell to test all API endpoints

Write-Host "🧪 Neural Vogue API Testing Script" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

$baseUrl = "http://localhost:3000"

# Test 1: Health Check
Write-Host "Test 1: Health Check Endpoint" -ForegroundColor Yellow
Write-Host "GET $baseUrl/api/health" -ForegroundColor Gray
try {
    $health = Invoke-RestMethod -Uri "$baseUrl/api/health" -Method Get
    Write-Host "✓ Status: $($health.status)" -ForegroundColor Green
    Write-Host "✓ Message: $($health.message)" -ForegroundColor Green
    Write-Host "✓ Version: $($health.version)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ Health check failed: $_" -ForegroundColor Red
    Write-Host ""
}

# Test 2: Fit Recommendation - Medium Size
Write-Host "Test 2: Fit Recommendation (Medium Size)" -ForegroundColor Yellow
Write-Host "POST $baseUrl/api/recommend" -ForegroundColor Gray
$body1 = @{
    height = "175"
    weight = "70"
    shoulder = "45"
    chest = "95"
    waist = "80"
    outfit = 0
} | ConvertTo-Json

try {
    $result1 = Invoke-RestMethod -Uri "$baseUrl/api/recommend" -Method Post -Body $body1 -ContentType "application/json"
    Write-Host "✓ Recommended Size: $($result1.size)" -ForegroundColor Green
    Write-Host "✓ Fit Accuracy: $($result1.accuracy)" -ForegroundColor Green
    Write-Host "✓ Comfort Level: $($result1.comfort)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ Test failed: $_" -ForegroundColor Red
    Write-Host ""
}

# Test 3: Fit Recommendation - Small Size
Write-Host "Test 3: Fit Recommendation (Small Size)" -ForegroundColor Yellow
Write-Host "POST $baseUrl/api/recommend" -ForegroundColor Gray
$body2 = @{
    height = "165"
    weight = "55"
    shoulder = "40"
    chest = "85"
    waist = "70"
    outfit = 1
} | ConvertTo-Json

try {
    $result2 = Invoke-RestMethod -Uri "$baseUrl/api/recommend" -Method Post -Body $body2 -ContentType "application/json"
    Write-Host "✓ Recommended Size: $($result2.size)" -ForegroundColor Green
    Write-Host "✓ Fit Accuracy: $($result2.accuracy)" -ForegroundColor Green
    Write-Host "✓ Comfort Level: $($result2.comfort)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ Test failed: $_" -ForegroundColor Red
    Write-Host ""
}

# Test 4: Fit Recommendation - Large Size
Write-Host "Test 4: Fit Recommendation (Large Size)" -ForegroundColor Yellow
Write-Host "POST $baseUrl/api/recommend" -ForegroundColor Gray
$body3 = @{
    height = "190"
    weight = "95"
    shoulder = "50"
    chest = "110"
    waist = "95"
    outfit = 2
} | ConvertTo-Json

try {
    $result3 = Invoke-RestMethod -Uri "$baseUrl/api/recommend" -Method Post -Body $body3 -ContentType "application/json"
    Write-Host "✓ Recommended Size: $($result3.size)" -ForegroundColor Green
    Write-Host "✓ Fit Accuracy: $($result3.accuracy)" -ForegroundColor Green
    Write-Host "✓ Comfort Level: $($result3.comfort)" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "✗ Test failed: $_" -ForegroundColor Red
    Write-Host ""
}

# Test 5: Error Handling - Invalid Input
Write-Host "Test 5: Error Handling (Missing Fields)" -ForegroundColor Yellow
Write-Host "POST $baseUrl/api/recommend" -ForegroundColor Gray
$bodyInvalid = @{
    height = "175"
    weight = "70"
} | ConvertTo-Json

try {
    $resultInvalid = Invoke-RestMethod -Uri "$baseUrl/api/recommend" -Method Post -Body $bodyInvalid -ContentType "application/json"
    Write-Host "✗ Should have returned an error" -ForegroundColor Red
    Write-Host ""
} catch {
    Write-Host "✓ Correctly handled invalid input: $($_.Exception.Response.StatusCode)" -ForegroundColor Green
    Write-Host ""
}

Write-Host "===================================" -ForegroundColor Cyan
Write-Host "✅ All tests completed!" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend running at: http://localhost:3000" -ForegroundColor Cyan
Write-Host "API Documentation: See README.md" -ForegroundColor Cyan
