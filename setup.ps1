# Unsplash Image Search - Setup Script for Windows PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Unsplash Image Search - Setup" -ForegroundColor Cyan
Write-Host "  MERN Stack Application" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

# Check if MongoDB is installed
Write-Host "Checking MongoDB installation..." -ForegroundColor Yellow
try {
    $mongoVersion = mongod --version | Select-String -Pattern "version" | Select-Object -First 1
    Write-Host "✓ MongoDB is installed" -ForegroundColor Green
} catch {
    Write-Host "⚠ MongoDB not found in PATH" -ForegroundColor Yellow
    Write-Host "You can use MongoDB Atlas instead" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Installing Dependencies" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Install server dependencies
Write-Host "Installing server dependencies..." -ForegroundColor Yellow
Set-Location server
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Server dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install server dependencies" -ForegroundColor Red
    exit 1
}

# Install client dependencies
Write-Host ""
Write-Host "Installing client dependencies..." -ForegroundColor Yellow
Set-Location ../client
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Client dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install client dependencies" -ForegroundColor Red
    exit 1
}

Set-Location ..

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setting up Environment Files" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Create server .env if not exists
if (!(Test-Path "server\.env")) {
    Write-Host "Creating server/.env from template..." -ForegroundColor Yellow
    Copy-Item "server\.env.example" "server\.env"
    Write-Host "✓ Created server/.env" -ForegroundColor Green
    Write-Host "⚠ Remember to update server/.env with your API keys!" -ForegroundColor Yellow
} else {
    Write-Host "✓ server/.env already exists" -ForegroundColor Green
}

# Create client .env if not exists
if (!(Test-Path "client\.env")) {
    Write-Host "Creating client/.env from template..." -ForegroundColor Yellow
    Copy-Item "client\.env.example" "client\.env"
    Write-Host "✓ Created client/.env" -ForegroundColor Green
} else {
    Write-Host "✓ client/.env already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Setup Complete!" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Configure your environment variables:" -ForegroundColor White
Write-Host "   - Edit server/.env with your API keys" -ForegroundColor Gray
Write-Host "     • UNSPLASH_ACCESS_KEY" -ForegroundColor Gray
Write-Host "     • GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET" -ForegroundColor Gray
Write-Host "     • FACEBOOK_APP_ID & FACEBOOK_APP_SECRET" -ForegroundColor Gray
Write-Host "     • GITHUB_CLIENT_ID & GITHUB_CLIENT_SECRET" -ForegroundColor Gray
Write-Host "     • MONGODB_URI (if using MongoDB Atlas)" -ForegroundColor Gray
Write-Host ""

Write-Host "2. Start MongoDB (if using local):" -ForegroundColor White
Write-Host "   mongod" -ForegroundColor Gray
Write-Host ""

Write-Host "3. Start the backend server (in a new terminal):" -ForegroundColor White
Write-Host "   cd server" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""

Write-Host "4. Start the frontend client (in another terminal):" -ForegroundColor White
Write-Host "   cd client" -ForegroundColor Gray
Write-Host "   npm start" -ForegroundColor Gray
Write-Host ""

Write-Host "5. Open your browser:" -ForegroundColor White
Write-Host "   http://localhost:3000" -ForegroundColor Gray
Write-Host ""

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Need help? Check these files:" -ForegroundColor Yellow
Write-Host "  • QUICKSTART.md - Step-by-step guide" -ForegroundColor Gray
Write-Host "  • README.md - Full documentation" -ForegroundColor Gray
Write-Host "  • API_DOCUMENTATION.md - API reference" -ForegroundColor Gray
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
