# Swagger API Documentation Guide

## 📁 Files Created

1. **`openapi.yaml`** - OpenAPI 3.0 specification (full API definition)
2. **`swagger.html`** - Swagger UI viewer (standalone HTML)
3. **`API_ENDPOINTS.md`** - Detailed API documentation (human-readable)

---

## 🚀 How to View Swagger UI

### Option 1: Using Live Server (Recommended)

1. **Install Live Server extension in VS Code:**
   ```
   Search: "Live Server" by Ritwick Dey
   ```

2. **Open `swagger.html` and click "Go Live"**
   - Right-click on `swagger.html` → "Open with Live Server"
   - Or click "Go Live" button in status bar
   - Access at: `http://localhost:5500/swagger.html`

3. **Interactive API testing:**
   - Try out endpoints directly from browser
   - See request/response examples
   - View all schemas and models

### Option 2: Using Python HTTP Server

```bash
# Navigate to project root
cd e:\prj\prj

# Start HTTP server (Python 3)
python -m http.server 8000

# Open in browser
# http://localhost:8000/swagger.html
```

### Option 3: Using Node.js HTTP Server

```bash
# Install http-server globally
npm install -g http-server

# Start server
http-server -p 8000

# Open in browser
# http://localhost:8000/swagger.html
```

### Option 4: Online Swagger Editor

1. Go to https://editor.swagger.io/
2. Copy content from `openapi.yaml`
3. Paste into editor
4. View and test API interactively

---

## 🛠️ Integration with Backend

### Express.js Integration

```bash
# Install dependencies
npm install swagger-ui-express yamljs
```

```javascript
// server.js or app.js
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const app = express();

// Load OpenAPI specification
const swaggerDocument = YAML.load('./openapi.yaml');

// Serve Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customCss: '.swagger-ui .topbar { background-color: #2563eb; }',
  customSiteTitle: "Pickleball API Docs",
  swaggerOptions: {
    persistAuthorization: true,
    displayOperationId: false,
    filter: true,
    tryItOutEnabled: true
  }
}));

// Your API routes
app.use('/api', routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API Docs available at http://localhost:${PORT}/api-docs`);
});
```

### NestJS Integration

```bash
# Install dependencies
npm install @nestjs/swagger swagger-ui-express
```

```typescript
// main.ts
import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import * as fs from 'fs';
import * as YAML from 'yamljs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Option 1: Generate from code
  const config = new DocumentBuilder()
    .setTitle('Pickleball Court Booking API')
    .setDescription('API for managing pickleball court bookings')
    .setVersion('1.0.0')
    .addTag('courts')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  
  // Option 2: Load from openapi.yaml
  // const document = YAML.load('./openapi.yaml');
  
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(3000);
  console.log('API Docs: http://localhost:3000/api-docs');
}
bootstrap();
```

---

## 🎨 Customization Options

### Custom Styling

Edit `swagger.html` to customize appearance:

```html
<style>
    /* Change primary color */
    .swagger-ui .topbar {
        background-color: #2563eb; /* Blue */
    }
    
    /* Hide "Authorize" button (if no auth) */
    .swagger-ui .auth-wrapper {
        display: none;
    }
    
    /* Customize font */
    .swagger-ui {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
</style>
```

### Add Custom Logo

```javascript
window.ui = SwaggerUIBundle({
    // ... other options
    customSiteTitle: "Pickleball API",
    customfavIcon: "/assets/favicon.ico",
    customCss: '.topbar-wrapper img { content: url("/assets/logo.png"); }'
});
```

---

## 📝 Generate Client/Server Code

### Generate TypeScript Client

```bash
# Install OpenAPI Generator
npm install @openapitools/openapi-generator-cli -g

# Generate TypeScript Axios client
openapi-generator-cli generate \
  -i openapi.yaml \
  -g typescript-axios \
  -o ./src/api-client \
  --additional-properties=supportsES6=true,withInterfaces=true

# Use in your frontend
import { CourtsApi, BookingsApi } from './api-client';

const courtsApi = new CourtsApi(undefined, 'http://localhost:3000/api');
const courts = await courtsApi.getCourts();
```

### Generate Express Server Stub

```bash
# Generate Node.js Express server
openapi-generator-cli generate \
  -i openapi.yaml \
  -g nodejs-express-server \
  -o ./backend-generated

# Review generated code and implement business logic
```

### Generate Other Languages

```bash
# Java Spring Boot
openapi-generator-cli generate -i openapi.yaml -g spring -o ./backend-java

# Python Flask
openapi-generator-cli generate -i openapi.yaml -g python-flask -o ./backend-python

# Go
openapi-generator-cli generate -i openapi.yaml -g go-server -o ./backend-go

# List all available generators
openapi-generator-cli list
```

---

## 🧪 Testing with Swagger UI

### Try It Out Feature

1. Open Swagger UI in browser
2. Click on any endpoint (e.g., `GET /courts`)
3. Click "Try it out" button
4. Fill in parameters if needed
5. Click "Execute"
6. View response with status code, headers, and body

### Example: Create a Booking

```
POST /bookings
Body:
{
  "timeSlotId": "1",
  "userName": "Nguyễn Văn A",
  "userPhone": "0912345678",
  "userEmail": "test@example.com",
  "notes": "Test booking"
}
```

---

## 📚 API Documentation Features

### What's Included in openapi.yaml

✅ **18 Endpoints:**
- Courts: 5 operations
- Time Slots: 6 operations
- Bookings: 5 operations
- Pricing Rules: 4 operations

✅ **Complete Schemas:**
- Court, TimeSlot, Booking, PricingRule
- Input/Output models with validation
- Enums for status fields
- Error response schemas

✅ **Validation Rules:**
- Required vs optional fields
- String patterns (phone, time format)
- Min/max lengths
- Enum values

✅ **Examples:**
- Request body examples
- Response examples
- Query parameter examples
- Error response examples

✅ **Reusable Components:**
- Response templates (400, 404, 500)
- Schema definitions
- Security schemes (JWT prepared)

---

## 🔐 Adding Authentication (Future)

### Update openapi.yaml

```yaml
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT

# Apply to all endpoints
security:
  - bearerAuth: []

# Or apply to specific endpoints
paths:
  /admin/courts:
    post:
      security:
        - bearerAuth: []
```

### Test with Bearer Token

In Swagger UI:
1. Click "Authorize" button (lock icon)
2. Enter: `Bearer YOUR_JWT_TOKEN`
3. All requests will include Authorization header

---

## 📊 API Versioning

### URL Versioning

```yaml
servers:
  - url: http://localhost:3000/api/v1
    description: API Version 1
  - url: http://localhost:3000/api/v2
    description: API Version 2
```

### Header Versioning

```yaml
parameters:
  - name: API-Version
    in: header
    required: false
    schema:
      type: string
      enum: [v1, v2]
```

---

## 🚀 Best Practices

### 1. Keep openapi.yaml Updated
- Update spec whenever you change API
- Use version control (git)
- Review spec in code reviews

### 2. Use Descriptive Names
- Clear operation IDs
- Meaningful schema names
- Detailed descriptions

### 3. Provide Examples
- Request examples for all inputs
- Response examples for success/error
- Use realistic data

### 4. Validate Spec
```bash
# Install validator
npm install -g @ibm/openapi-validator

# Validate openapi.yaml
openapi-validator openapi.yaml
```

### 5. Document Edge Cases
- Error scenarios
- Rate limits
- Pagination
- Filtering options

---

## 🔗 Useful Links

- **OpenAPI Specification:** https://spec.openapis.org/oas/v3.0.3
- **Swagger UI:** https://swagger.io/tools/swagger-ui/
- **Swagger Editor:** https://editor.swagger.io/
- **OpenAPI Generator:** https://openapi-generator.tech/
- **VS Code Extension:** https://marketplace.visualstudio.com/items?itemName=42Crunch.vscode-openapi

---

## 📞 Support

For questions or issues:
- Check `API_ENDPOINTS.md` for detailed documentation
- Review `openapi.yaml` for technical specification
- Test endpoints using Swagger UI

---

**Last Updated:** November 1, 2025
**Version:** 1.0.0
