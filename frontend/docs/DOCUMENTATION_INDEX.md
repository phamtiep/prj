# 📚 Pickleball Court Booking - Documentation Index

Welcome to the Pickleball Court Booking application documentation. This index will help you navigate through all available documentation.

---

## 🚀 Quick Start Guides

### For Developers
- **[README.md](../README.md)** - Project overview, setup instructions, and development guide
- **[DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md)** - ⭐ Architecture & code organization for new developers
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Quick reference for common tasks and commands

### For Backend Developers
- **[QUICK_START_BACKEND.md](./QUICK_START_BACKEND.md)** - Quick start guide for backend integration
- **[API_ENDPOINTS.md](./API_ENDPOINTS.md)** - Complete API endpoints documentation with examples
- **[openapi.yaml](../openapi.yaml)** - OpenAPI 3.0 specification (Swagger)
- **[SWAGGER_GUIDE.md](./SWAGGER_GUIDE.md)** - How to use and integrate Swagger documentation

---

## 🏗️ Architecture & Integration

### API Integration
- **[API_INTEGRATION.md](./API_INTEGRATION.md)** - Comprehensive API integration guide
- **[BACKEND_INTEGRATION_SUMMARY.md](./BACKEND_INTEGRATION_SUMMARY.md)** - Backend integration summary
- **[MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md)** - Mock vs Real API toggle documentation
- **[MOCK_TOGGLE_SUMMARY.md](./MOCK_TOGGLE_SUMMARY.md)** - Summary of mock data implementation

---

## 🎨 Features Documentation

### Core Features
- **[FEATURES.md](./FEATURES.md)** - Complete list of application features
- **[PRICING_BOOKING.md](./PRICING_BOOKING.md)** - Pricing and booking system documentation
- **[RULE_BASED_PRICING.md](./RULE_BASED_PRICING.md)** - ⭐ Rule-based bulk pricing (ALL days support)
- **[CUSTOM_PRICING_TOGGLE.md](./CUSTOM_PRICING_TOGGLE.md)** - 🆕 Safety toggle for price editing
- **[BOOKING_DETAIL_FEATURE.md](./BOOKING_DETAIL_FEATURE.md)** - Booking detail modal and management features
- **[BOOKING_PERIOD_UPDATE.md](./BOOKING_PERIOD_UPDATE.md)** - 🆕 Extended booking period to 30 days
- **[DATE_PICKER_UI_UPDATE.md](./DATE_PICKER_UI_UPDATE.md)** - 🆕 Date picker UI enhancement
- **[RULE_BASED_PRICING.md](./RULE_BASED_PRICING.md)** - 🆕 Rule-based bulk pricing update

---

## 🐳 Deployment & DevOps

### Docker & Deployment
- **[DOCKER.md](./DOCKER.md)** - Docker setup and usage guide
- **[DOCKER_SETUP_SUMMARY.md](./DOCKER_SETUP_SUMMARY.md)** - Docker setup summary
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide
- **[docker-compose.yml](../docker-compose.yml)** - Docker Compose configuration
- **[Dockerfile](../Dockerfile)** - Docker image definition
- **[nginx.conf](../nginx.conf)** - Nginx configuration for production

---

## 📝 Change Logs & Summaries

### Project History
- **[REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)** - Code refactoring history
- **[CODE_RESTORE_SUMMARY.md](./CODE_RESTORE_SUMMARY.md)** - Code restoration notes
- **[UPDATE_SUMMARY.md](./UPDATE_SUMMARY.md)** - Recent updates summary

---

## 📖 Documentation by Topic

### 🎯 Getting Started
1. Read [README.md](../README.md) for project overview
2. **Read [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) for architecture** ⭐
3. Follow [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for setup
4. Check [FEATURES.md](./FEATURES.md) to understand capabilities

### 🔌 Backend Integration
1. Start with [QUICK_START_BACKEND.md](./QUICK_START_BACKEND.md)
2. Review [API_ENDPOINTS.md](./API_ENDPOINTS.md) for all endpoints
3. Use [SWAGGER_GUIDE.md](./SWAGGER_GUIDE.md) to view API docs
4. Check [openapi.yaml](../openapi.yaml) for OpenAPI specification
5. Configure mock/API mode using [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md)

### 🎨 Frontend Development
1. Review [FEATURES.md](./FEATURES.md) for implemented features
2. Check [BOOKING_DETAIL_FEATURE.md](./BOOKING_DETAIL_FEATURE.md) for booking flow
3. Read [PRICING_BOOKING.md](./PRICING_BOOKING.md) for pricing logic

### 🚀 Deployment
1. For local development: [README.md](../README.md)
2. For Docker: [DOCKER.md](./DOCKER.md)
3. For production: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🔧 Configuration Files

### Build & Development
- `package.json` - NPM dependencies and scripts
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration

### Environment Variables
- `.env` - Development environment variables (create from `.env.example`)
- See [API_INTEGRATION.md](./API_INTEGRATION.md) for environment configuration

---

## 📂 Project Structure

```
prj/
├── src/
│   ├── components/      # React components
│   │   ├── admin/      # Admin components
│   │   ├── booking/    # Booking components
│   │   ├── courts/     # Court components
│   │   ├── layout/     # Layout components
│   │   └── ui/         # UI components
│   ├── config/         # Configuration
│   ├── data/           # Mock data
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── scripts/            # Build & deploy scripts
└── docs/              # This documentation
```

---

## 🆘 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Change port in vite.config.ts or use:
npm run dev -- --port 3000
```

**API not connecting:**
1. Check `.env` file has correct `VITE_API_BASE_URL`
2. Enable mock data: `VITE_USE_MOCK_DATA=true`
3. See [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md)

**Docker build fails:**
1. Check Docker is running
2. Review [DOCKER.md](./DOCKER.md)
3. Try: `docker-compose down && docker-compose up --build`

---

## 📞 Support & Contributing

### Getting Help
- Check relevant documentation above
- Review [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for common tasks
- See [README.md](../README.md) for setup issues

### Contributing
- Follow project architecture guidelines in [README.md](../README.md)
- Use TypeScript and follow existing code style
- Update documentation when adding features

---

## 📊 Quick Reference Table

| Task | Documentation |
|------|--------------|
| Setup project | [README.md](../README.md) |
| Understand architecture | [DEVELOPER_GUIDE.md](./DEVELOPER_GUIDE.md) ⭐ |
| Backend API integration | [API_ENDPOINTS.md](./API_ENDPOINTS.md) |
| View API docs | [swagger.html](../swagger.html) or [SWAGGER_GUIDE.md](./SWAGGER_GUIDE.md) |
| Toggle mock data | [MOCK_API_TOGGLE.md](./MOCK_API_TOGGLE.md) |
| Deploy with Docker | [DOCKER.md](./DOCKER.md) |
| Deploy to production | [DEPLOYMENT.md](./DEPLOYMENT.md) |
| Understand features | [FEATURES.md](./FEATURES.md) |
| Booking system details | [BOOKING_DETAIL_FEATURE.md](./BOOKING_DETAIL_FEATURE.md) |

---

## 🔄 Recently Updated
- ✅ **API Endpoints Documentation** - Complete REST API specification
- ✅ **Swagger/OpenAPI** - Interactive API documentation
- ✅ **Booking Details Feature** - View/edit bookings from time slots
- ✅ **Mock/API Toggle** - Easy switch between mock and real data
- ✅ **Performance Optimizations** - React.memo, useMemo, useCallback
- ✅ **Code Cleanup** - Removed debug logs, improved type safety

---

## 📅 Version Information

**Application Version:** 1.0.0  
**Documentation Last Updated:** November 1, 2025  
**Node Version:** >=18.0.0  
**React Version:** 18.3.1  
**TypeScript Version:** 5.6.2  

---

**Happy Coding! 🎾**
