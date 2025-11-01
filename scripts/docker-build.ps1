# Build Docker image
Write-Host "Building Docker image..." -ForegroundColor Green
docker build -t pickleball-frontend:latest .

# Run with docker-compose
Write-Host "Starting application with docker-compose..." -ForegroundColor Green
docker-compose up -d

Write-Host "Application is running on http://localhost:3000" -ForegroundColor Cyan
Write-Host "To stop: docker-compose down" -ForegroundColor Yellow
