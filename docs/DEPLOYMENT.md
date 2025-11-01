# Deployment Checklist

## Pre-Deployment

### Environment Configuration
- [ ] Copy `.env.example` to `.env`
- [ ] Configure `VITE_API_BASE_URL` với backend URL
- [ ] Set up feature flags theo yêu cầu
- [ ] Configure booking và court settings
- [ ] Kiểm tra tất cả biến môi trường bắt buộc

### Build & Test
- [ ] Run `npm install` để cài đặt dependencies
- [ ] Run `npm run build` để test production build
- [ ] Run `npm run preview` để test production locally
- [ ] Kiểm tra không có TypeScript errors
- [ ] Test tất cả features chính

### Docker Preparation
- [ ] Docker và Docker Compose đã được cài đặt
- [ ] Test Docker build locally: `npm run docker:build`
- [ ] Test container locally: `npm run docker:run`
- [ ] Verify application chạy đúng trên `http://localhost:3000`

## Deployment Options

### Option 1: Docker Compose (Recommended)

**Bước 1: Chuẩn bị server**
```bash
# SSH vào server
ssh user@your-server

# Clone repository
git clone https://github.com/yourusername/pickleball-booking.git
cd pickleball-booking
```

**Bước 2: Cấu hình**
```bash
# Copy và edit environment file
cp .env.example .env
nano .env  # Chỉnh sửa với production values
```

**Bước 3: Deploy**
```bash
# Build và start
docker-compose up -d

# Verify
docker-compose ps
docker-compose logs -f
```

**Bước 4: Setup Nginx Reverse Proxy (Optional)**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 2: Docker Image từ Registry

**Bước 1: Push image**
```bash
# Local machine
docker build -t yourusername/pickleball-frontend:v1.0.0 .
docker push yourusername/pickleball-frontend:v1.0.0
```

**Bước 2: Deploy trên server**
```bash
# Server
docker pull yourusername/pickleball-frontend:v1.0.0
docker run -d \
  -p 80:80 \
  --env-file .env.production \
  --restart unless-stopped \
  --name pickleball-frontend \
  yourusername/pickleball-frontend:v1.0.0
```

### Option 3: Static Hosting (Vercel/Netlify)

**Vercel:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Netlify:**
```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

**Configure Environment Variables:**
- Thêm tất cả `VITE_*` variables vào dashboard
- Set build command: `npm run build`
- Set publish directory: `dist`

## Post-Deployment

### Verification
- [ ] Application accessible tại domain/IP
- [ ] Health check endpoint: `curl http://yourdomain.com/health`
- [ ] Test booking flow hoàn chỉnh
- [ ] Verify API connection hoạt động
- [ ] Test responsive trên mobile
- [ ] Check browser console không có errors

### Monitoring
- [ ] Setup monitoring (uptime, performance)
- [ ] Configure log aggregation
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Monitor Docker container stats

### Security
- [ ] SSL/TLS certificate đã cài đặt (HTTPS)
- [ ] Security headers configured
- [ ] CORS settings đúng
- [ ] API keys và secrets được bảo mật
- [ ] Rate limiting configured (nếu cần)

### Documentation
- [ ] Update README với production URL
- [ ] Document deployment process cho team
- [ ] Create runbook cho common issues
- [ ] Document rollback procedure

## Rollback Plan

### Docker Rollback
```bash
# List available images
docker images

# Stop current container
docker-compose down

# Switch to previous version in docker-compose.yml
# Or pull previous image version
docker pull yourusername/pickleball-frontend:v1.0.0-previous

# Start with previous version
docker-compose up -d
```

### Static Hosting Rollback
- Vercel/Netlify có built-in rollback trong dashboard
- Hoặc redeploy từ previous git commit

## Maintenance

### Regular Updates
```bash
# Pull latest code
git pull origin main

# Rebuild và restart
docker-compose down
docker-compose up -d --build

# Clean up old images
docker image prune -a
```

### Backup
- [ ] Backup environment files
- [ ] Backup nginx configuration
- [ ] Backup Docker compose files
- [ ] Document infrastructure setup

## Troubleshooting

### Container không start
```bash
# Check logs
docker-compose logs

# Check container status
docker-compose ps

# Rebuild from scratch
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

### Application errors
```bash
# Check Nginx logs inside container
docker exec -it pickleball-frontend cat /var/log/nginx/error.log

# Check if files exist
docker exec -it pickleball-frontend ls -la /usr/share/nginx/html
```

### Performance issues
```bash
# Monitor resources
docker stats

# Check container logs for errors
docker logs pickleball-frontend --tail 100
```

## Support Contacts
- DevOps Team: devops@company.com
- Backend Team: backend@company.com
- Frontend Team: frontend@company.com

## Related Documentation
- [DOCKER.md](./DOCKER.md) - Docker deployment guide
- [README.md](./README.md) - Project overview
- `.env.example` - Environment variables reference
