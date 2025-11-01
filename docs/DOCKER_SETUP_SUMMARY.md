# Docker & Environment Configuration Summary

## 📦 Files Added

### Docker Configuration
1. **Dockerfile** - Multi-stage Docker build
   - Build stage: Node 18 Alpine
   - Production stage: Nginx Alpine
   - Optimized for production với smaller image size

2. **.dockerignore** - Exclude unnecessary files from Docker build

3. **docker-compose.yml** - Docker Compose configuration
   - Easy one-command deployment
   - Environment variable support
   - Network configuration

4. **nginx.conf** - Production Nginx configuration
   - Gzip compression
   - Static asset caching
   - Security headers
   - Client-side routing support
   - Health check endpoint

### Environment Configuration
5. **.env.example** - Template for all environment variables

6. **.env.development** - Development environment settings

7. **.env.production** - Production environment settings

8. **src/vite-env.d.ts** - TypeScript definitions for env variables

9. **src/config/env.ts** - Environment configuration helper
   - Type-safe environment access
   - Default values
   - Environment validation

10. **src/config/index.ts** - Config barrel export

### Scripts
11. **scripts/docker-build.sh** - Bash script for Docker deployment

12. **scripts/docker-build.ps1** - PowerShell script for Docker deployment (Windows)

### Documentation
13. **DOCKER.md** - Comprehensive Docker deployment guide
    - Prerequisites
    - Quick start
    - Production deployment
    - Troubleshooting
    - CI/CD integration examples

14. **DEPLOYMENT.md** - Deployment checklist and procedures
    - Pre-deployment checklist
    - Multiple deployment options
    - Post-deployment verification
    - Rollback procedures
    - Maintenance guide

### Updated Files
15. **README.md** - Updated with:
    - Docker deployment instructions
    - Environment variables section
    - Deployment options

16. **package.json** - Added Docker-related scripts:
    - `docker:build`
    - `docker:run`
    - `docker:stop`
    - `docker:compose:up`
    - `docker:compose:down`
    - `docker:compose:logs`

17. **.gitignore** - Enhanced with:
    - Environment files
    - Docker overrides
    - Build artifacts

## 🎯 Key Features

### Environment Variables Support
- ✅ Type-safe environment configuration
- ✅ Separate configs for dev/production
- ✅ Feature flags (booking, payments, notifications)
- ✅ Configurable API settings
- ✅ Booking duration settings
- ✅ Court price configuration

### Docker Features
- ✅ Multi-stage build (smaller image)
- ✅ Production-optimized Nginx
- ✅ Gzip compression
- ✅ Asset caching
- ✅ Security headers
- ✅ Health check endpoint
- ✅ Docker Compose support
- ✅ Easy deployment scripts

### Deployment Options
1. **Docker Compose** (Recommended)
   - One command deployment
   - Easy configuration
   - Production-ready

2. **Docker Manual**
   - More control
   - Custom configuration

3. **Static Hosting**
   - Vercel, Netlify
   - GitHub Pages ready

## 🚀 Quick Start

### Development
```bash
# Copy environment
cp .env.example .env

# Install dependencies
npm install

# Run dev server
npm run dev
```

### Production with Docker
```bash
# Copy environment
cp .env.example .env

# Edit .env with production values

# Start with Docker Compose
npm run docker:compose:up

# Or use Windows script
.\scripts\docker-build.ps1

# Or use Linux/Mac script
./scripts/docker-build.sh
```

## 📋 Environment Variables

### Required
- `VITE_API_BASE_URL` - Backend API URL

### Optional with Defaults
- `VITE_APP_NAME` - Application name
- `VITE_ENABLE_BOOKING` - Enable booking (default: true)
- `VITE_ENABLE_PAYMENTS` - Enable payments (default: false)
- `VITE_ENABLE_NOTIFICATIONS` - Enable notifications (default: true)
- `VITE_DEFAULT_BOOKING_DURATION` - Default duration in minutes (default: 60)
- `VITE_DEFAULT_COURT_PRICE` - Default price (default: 100000)
- `VITE_CURRENCY` - Currency (default: VND)

### Docker-specific
- `PORT` - Port to expose (default: 3000)
- `NODE_ENV` - Environment mode (default: production)

## 🔧 Usage Examples

### Using Environment Variables in Code
```typescript
import { env } from '@/config';

// Access configuration
console.log(env.apiBaseUrl);
console.log(env.features.booking);
console.log(env.booking.defaultDuration);
console.log(env.court.defaultPrice);
```

### Docker Commands
```bash
# Build image
npm run docker:build

# Run container
npm run docker:run

# Stop container
npm run docker:stop

# Docker Compose
npm run docker:compose:up
npm run docker:compose:down
npm run docker:compose:logs
```

### Health Check
```bash
curl http://localhost:3000/health
```

## 📚 Documentation

1. **README.md** - Project overview and quick start
2. **DOCKER.md** - Detailed Docker deployment guide
3. **DEPLOYMENT.md** - Complete deployment checklist
4. **.env.example** - All available environment variables

## 🔐 Security Best Practices

- ✅ Environment variables không commit vào git
- ✅ .gitignore configured properly
- ✅ Security headers trong Nginx
- ✅ Separate configs cho dev/production
- ✅ Type-safe environment access
- ✅ No sensitive data in Docker images

## 🎨 Best Practices Applied

1. **12-Factor App** - Environment-based configuration
2. **Docker Multi-stage Build** - Smaller production images
3. **Infrastructure as Code** - Reproducible deployments
4. **Documentation** - Comprehensive guides
5. **Type Safety** - TypeScript for environment vars
6. **Security** - Headers, HTTPS-ready, secure defaults
7. **Performance** - Caching, compression, optimization
8. **Maintainability** - Clear structure, good documentation

## 🔄 Next Steps

1. Configure `.env` với actual values
2. Setup backend API connection
3. Test Docker deployment locally
4. Deploy to staging environment
5. Setup CI/CD pipeline
6. Configure monitoring
7. Setup SSL certificate
8. Production deployment

## 📞 Support

Tham khảo:
- [DOCKER.md](./DOCKER.md) - Docker deployment issues
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deployment procedures
- Project Issues - GitHub issues page
