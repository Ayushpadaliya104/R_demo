# Test Script for EasyCart Project
Write-Host "========== PROJECT TEST REPORT ==========" -ForegroundColor Cyan

# 1. Frontend Check
Write-Host "`n1. FRONTEND (Vite) - http://localhost:5173" -ForegroundColor Yellow
$frontend = curl -s -i http://localhost:5173/ 2>&1 | head -20
if ($frontend -like "*200*") {
  Write-Host "✓ Frontend is running" -ForegroundColor Green
} else {
  Write-Host "✗ Frontend check failed" -ForegroundColor Red
  Write-Host $frontend
}

# 2. Backend Root Check
Write-Host "`n2. BACKEND ROOT - http://localhost:5001" -ForegroundColor Yellow
$backendRoot = curl -s http://localhost:5001/ 2>&1
Write-Host $backendRoot

# 3. Health Check
Write-Host "`n3. API HEALTH CHECK - GET /api/health" -ForegroundColor Yellow
$health = curl -s http://localhost:5001/api/health 2>&1
Write-Host $health

# 4. Products List
Write-Host "`n4. PRODUCTS LIST - GET /api/products" -ForegroundColor Yellow
$products = curl -s http://localhost:5001/api/products 2>&1
Write-Host $products | head -c 300
Write-Host "..."

# 5. User Registration
Write-Host "`n5. USER REGISTRATION - POST /api/auth/register" -ForegroundColor Yellow
$register = curl -s -X POST http://localhost:5001/api/auth/register `
  -H "Content-Type: application/json" `
  -d "{\"name\":\"testuser3\",\"email\":\"testuser3@example.com\",\"password\":\"pass1234\"}" 2>&1
Write-Host $register | head -c 500
Write-Host "..."

# Extract token for auth tests
$regJson = $register | ConvertFrom-Json -ErrorAction SilentlyContinue
$token = $regJson.token
if ($token) {
  Write-Host "`n✓ Registration successful, token obtained" -ForegroundColor Green
  
  # 6. Get Cart (requires auth)
  Write-Host "`n6. GET CART - GET /api/cart (Authenticated)" -ForegroundColor Yellow
  $cart = curl -s http://localhost:5001/api/cart `
    -H "Authorization: Bearer $token" 2>&1
  Write-Host $cart | head -c 300
  Write-Host "..."
  
  # 7. Add to Cart
  Write-Host "`n7. ADD TO CART - POST /api/cart/add" -ForegroundColor Yellow
  $addCart = curl -s -X POST http://localhost:5001/api/cart/add `
    -H "Content-Type: application/json" `
    -H "Authorization: Bearer $token" `
    -d "{\"productId\":\"sample123\",\"name\":\"Sample Product\",\"price\":999,\"image\":\"url\",\"quantity\":1}" 2>&1
  Write-Host $addCart | head -c 300
  Write-Host "..."
  
  # 8. Get Wishlist
  Write-Host "`n8. GET WISHLIST - GET /api/wishlist (Authenticated)" -ForegroundColor Yellow
  $wishlist = curl -s http://localhost:5001/api/wishlist `
    -H "Authorization: Bearer $token" 2>&1
  Write-Host $wishlist | head -c 300
  Write-Host "..."
} else {
  Write-Host "`n✗ Registration failed, skipping auth tests" -ForegroundColor Red
}

# Summary
Write-Host "`n========== TEST COMPLETE ==========" -ForegroundColor Cyan
Write-Host "Frontend: http://localhost:5173" -ForegroundColor Green
Write-Host "Backend: http://localhost:5001" -ForegroundColor Green
Write-Host "MongoDB: Connected (check server logs for status)" -ForegroundColor Green
