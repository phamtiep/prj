# Docker Deployment Guide

## Prerequisites
- Docker installed
- Docker Compose installed

## Quick Start

### Using Docker Compose (Recommended)
```bash
# Copy environment file
cp .env.example .env

# Edit .env with your configuration
# nano .env  # or use any text editor

# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### Using Docker directly
```bash
# Build image
docker build -t pickleball-frontend:latest .

# Run container
docker run -d \
  -p 3000:80 \
  --name pickleball-frontend \
  pickleball-frontend:latest

# View logs
docker logs -f pickleball-frontend

# Stop container
docker stop pickleball-frontend
docker rm pickleball-frontend
```

## Environment Variables

### Required Variables
- `VITE_API_BASE_URL`: Backend API URL

### Optional Variables
- `PORT`: Port to expose (default: 3000)
- `NODE_ENV`: Environment mode (default: production)
- `VITE_APP_NAME`: Application name
- `VITE_ENABLE_BOOKING`: Enable/disable booking feature
- `VITE_ENABLE_PAYMENTS`: Enable/disable payments
- `VITE_ENABLE_NOTIFICATIONS`: Enable/disable notifications

See `.env.example` for full list of configuration options.

## Production Deployment

### Build for production
```bash
# Build image with production tag
docker build -t pickleball-frontend:v1.0.0 .

# Tag for registry
docker tag pickleball-frontend:v1.0.0 your-registry/pickleball-frontend:v1.0.0

# Push to registry
docker push your-registry/pickleball-frontend:v1.0.0
```

### Deploy to server
```bash
# SSH to your server
ssh user@your-server

# Pull image
docker pull your-registry/pickleball-frontend:v1.0.0

# Run with environment file
docker run -d \
  -p 80:80 \
  --env-file .env.production \
  --restart unless-stopped \
  --name pickleball-frontend \
  your-registry/pickleball-frontend:v1.0.0
```

## Docker Hub Deployment
```bash
# Login to Docker Hub
docker login

# Tag image
docker tag pickleball-frontend:latest yourusername/pickleball-frontend:latest

# Push to Docker Hub
docker push yourusername/pickleball-frontend:latest
```

## Health Check
The application includes a health check endpoint at `/health`

```bash
# Check if container is healthy
curl http://localhost:3000/health
```

## Nginx Configuration
The application uses Nginx with:
- Gzip compression
- Static asset caching (1 year)
- Security headers
- Client-side routing support
- Health check endpoint

## Troubleshooting

### View container logs
```bash
docker logs pickleball-frontend
```

### Access container shell
```bash
docker exec -it pickleball-frontend sh
```

### Rebuild without cache
```bash
docker build --no-cache -t pickleball-frontend:latest .
```

### Check container resource usage
```bash
docker stats pickleball-frontend
```

## Multi-stage Build Benefits
- Smaller image size (only production files)
- Faster deployment
- More secure (no build tools in production)
- Optimized for production

## Security Best Practices
1. Use environment variables for sensitive data
2. Don't commit `.env` files
3. Use specific version tags instead of `latest`
4. Regularly update base images
5. Scan images for vulnerabilities
6. Use non-root user in production (already configured)

## CI/CD Integration

### GitHub Actions Example
```yaml
name: Build and Deploy

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Build Docker image
        run: docker build -t pickleball-frontend:${{ github.sha }} .
      
      - name: Push to registry
        run: |
          docker login -u ${{ secrets.DOCKER_USERNAME }} -p ${{ secrets.DOCKER_PASSWORD }}
          docker push pickleball-frontend:${{ github.sha }}
```

## Monitoring
- Application logs: `docker-compose logs -f`
- Container stats: `docker stats`
- Health endpoint: `http://localhost:3000/health`
