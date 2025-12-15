# Enkh Finance - Backend API Setup with Strapi

## Overview
This document defines the backend API structure for Enkh Finance using Strapi CMS. Strapi will serve as a headless CMS providing REST and GraphQL APIs for content management.

---

## Tech Stack
- **CMS**: Strapi v4.x
- **Database**: PostgreSQL (recommended for production) or SQLite (development)
- **Authentication**: JWT-based authentication
- **File Storage**: Local storage or AWS S3 (production)
- **API Type**: REST API (primary) + GraphQL (optional)

---

## Base URL
```
Development: http://localhost:1337/api
Production: https://api.enkhfinance.mn/api
```

---

## Content Types & API Routes

### 1. Loan Products
**Collection Type**: `loan-products`

#### Fields:
```javascript
{
  slug: String (unique, required) // e.g., "car-loan", "consumer-loan"
  name: JSON (localized) // {mn: "", en: "", ru: ""}
  shortDescription: JSON (localized)
  fullDescription: JSON (localized, rich text)
  icon: String // Icon name from lucide-react
  category: Enum ["personal", "business", "trust"]
  featured: Boolean
  active: Boolean
  
  // Loan Details
  minAmount: Number
  maxAmount: Number
  minTerm: Number // in months
  maxTerm: Number
  interestRateMin: Number
  interestRateMax: Number
  
  // Requirements
  requirements: JSON (localized array)
  documents: JSON (localized array)
  
  // Features & Benefits
  features: JSON (localized array)
  benefits: JSON (localized array)
  
  // SEO
  metaTitle: JSON (localized)
  metaDescription: JSON (localized)
  
  // Media
  heroImage: Media
  thumbnailImage: Media
  gallery: Media[] (multiple)
  
  // Ordering
  order: Number
}
```

#### API Endpoints:
```
GET    /api/loan-products                    // Get all products
GET    /api/loan-products?locale=mn          // Get products by locale
GET    /api/loan-products/:slug              // Get single product by slug
GET    /api/loan-products?filters[featured][$eq]=true // Get featured
POST   /api/loan-products                    // Create (Admin only)
PUT    /api/loan-products/:id                // Update (Admin only)
DELETE /api/loan-products/:id                // Delete (Admin only)
```

---

### 2. News & Articles
**Collection Type**: `news-articles`

#### Fields:
```javascript
{
  slug: String (unique, required)
  title: JSON (localized)
  excerpt: JSON (localized)
  content: JSON (localized, rich text)
  
  // Metadata
  author: String
  publishedDate: DateTime
  category: Enum ["announcement", "press-release", "financial-news", "company-update"]
  tags: JSON (array)
  
  // Media
  featuredImage: Media
  gallery: Media[] (multiple)
  
  // SEO
  metaTitle: JSON (localized)
  metaDescription: JSON (localized)
  
  // Status
  status: Enum ["draft", "published", "archived"]
  featured: Boolean
  
  // Engagement
  views: Number (default: 0)
}
```

#### API Endpoints:
```
GET    /api/news-articles                           // Get all articles
GET    /api/news-articles?locale=en                 // Get by locale
GET    /api/news-articles/:slug                     // Get single article
GET    /api/news-articles?filters[status][$eq]=published // Published only
GET    /api/news-articles?sort=publishedDate:desc   // Sort by date
GET    /api/news-articles?pagination[page]=1&pagination[pageSize]=10 // Paginated
POST   /api/news-articles                           // Create (Admin)
PUT    /api/news-articles/:id                       // Update (Admin)
DELETE /api/news-articles/:id                       // Delete (Admin)
```

---

### 3. Loan Applications
**Collection Type**: `loan-applications`

#### Fields:
```javascript
{
  // Application Info
  applicationNumber: String (unique, auto-generated)
  loanProduct: Relation (loan-products)
  status: Enum ["pending", "reviewing", "approved", "rejected", "cancelled"]
  
  // Personal Information
  firstName: String (required)
  lastName: String (required)
  email: Email (required)
  phone: String (required)
  dateOfBirth: Date
  registrationNumber: String // National ID
  
  // Address
  address: JSON {
    street: String,
    district: String,
    city: String,
    zipCode: String
  }
  
  // Employment
  employmentStatus: Enum ["employed", "self-employed", "business-owner", "retired"]
  employer: String
  monthlyIncome: Number
  
  // Loan Details
  requestedAmount: Number (required)
  requestedTerm: Number (required) // in months
  purpose: Text
  
  // Collateral (for secured loans)
  collateralType: String
  collateralValue: Number
  collateralDescription: Text
  
  // Documents
  documents: Media[] (multiple)
  
  // Processing
  submittedAt: DateTime (auto)
  reviewedAt: DateTime
  reviewedBy: Relation (admin-users)
  notes: Text (admin only)
  
  // Communication
  language: Enum ["mn", "en", "ru"]
  preferredContactMethod: Enum ["email", "phone", "both"]
}
```

#### API Endpoints:
```
POST   /api/loan-applications                // Submit application (Public)
GET    /api/loan-applications                // List all (Admin only)
GET    /api/loan-applications/:id            // Get single (Admin only)
PUT    /api/loan-applications/:id            // Update status (Admin only)
GET    /api/loan-applications?filters[status][$eq]=pending // Filter by status
```

**Security**: Public can only POST. GET/PUT requires authentication.

---

### 4. Contact Form Submissions
**Collection Type**: `contact-submissions`

#### Fields:
```javascript
{
  // Contact Info
  name: String (required)
  email: Email (required)
  phone: String
  
  // Message
  subject: String
  message: Text (required)
  inquiryType: Enum ["general", "loan-inquiry", "support", "partnership", "complaint"]
  
  // Metadata
  submittedAt: DateTime (auto)
  status: Enum ["new", "in-progress", "resolved", "closed"]
  assignedTo: Relation (admin-users)
  
  // Response
  response: Text
  respondedAt: DateTime
  
  // Language
  language: Enum ["mn", "en", "ru"]
}
```

#### API Endpoints:
```
POST   /api/contact-submissions              // Submit contact form (Public)
GET    /api/contact-submissions              // List all (Admin only)
GET    /api/contact-submissions/:id          // Get single (Admin only)
PUT    /api/contact-submissions/:id          // Update/respond (Admin only)
```

---

### 5. FAQ Items
**Collection Type**: `faq-items`

#### Fields:
```javascript
{
  question: JSON (localized, required)
  answer: JSON (localized, rich text, required)
  category: Enum ["general", "loans", "application", "payments", "documents", "technical"]
  order: Number
  active: Boolean
  featured: Boolean
}
```

#### API Endpoints:
```
GET    /api/faq-items                        // Get all FAQs
GET    /api/faq-items?locale=mn              // Get by locale
GET    /api/faq-items?filters[category][$eq]=loans // Filter by category
GET    /api/faq-items?sort=order:asc         // Sorted by order
POST   /api/faq-items                        // Create (Admin)
PUT    /api/faq-items/:id                    // Update (Admin)
DELETE /api/faq-items/:id                    // Delete (Admin)
```

---

### 6. Reports & Documents
**Collection Type**: `financial-reports`

#### Fields:
```javascript
{
  title: JSON (localized, required)
  description: JSON (localized)
  
  // Report Details
  reportType: Enum ["annual", "quarterly", "monthly", "audit", "regulatory"]
  year: Number (required)
  quarter: Number (1-4, optional)
  month: Number (1-12, optional)
  
  // Files
  document: Media (PDF, required)
  documentMongolian: Media (PDF)
  documentEnglish: Media (PDF)
  documentRussian: Media (PDF)
  
  // Metadata
  publishedDate: DateTime
  fileSize: String (auto-calculated)
  
  // Status
  status: Enum ["draft", "published", "archived"]
  featured: Boolean
  
  // Ordering
  order: Number
}
```

#### API Endpoints:
```
GET    /api/financial-reports                // Get all reports
GET    /api/financial-reports?filters[status][$eq]=published // Published only
GET    /api/financial-reports?filters[year][$eq]=2024 // Filter by year
GET    /api/financial-reports/:id            // Get single report
POST   /api/financial-reports                // Create (Admin)
PUT    /api/financial-reports/:id            // Update (Admin)
DELETE /api/financial-reports/:id            // Delete (Admin)
```

---

### 7. Organizational Structure
**Collection Type**: `organization-nodes`

#### Fields:
```javascript
{
  nodeId: String (unique, required) // e.g., "shareholder", "board"
  title: JSON (localized, required)
  description: JSON (localized)
  level: Number (required) // Hierarchy level
  icon: String // Icon name
  parentNode: Relation (organization-nodes, optional)
  order: Number
  active: Boolean
}
```

#### API Endpoints:
```
GET    /api/organization-nodes               // Get all nodes
GET    /api/organization-nodes?locale=mn     // Get by locale
GET    /api/organization-nodes?populate=parentNode // With relations
POST   /api/organization-nodes               // Create (Admin)
PUT    /api/organization-nodes/:id           // Update (Admin)
DELETE /api/organization-nodes/:id           // Delete (Admin)
```

---

### 8. Company Information
**Single Type**: `company-info`

#### Fields:
```javascript
{
  // Company Details
  legalName: JSON (localized)
  brandName: String
  registrationNumber: String
  licenseNumber: String
  
  // Contact
  email: Email
  phone: String
  fax: String
  supportEmail: Email
  supportPhone: String
  
  // Address
  headquarters: JSON {
    street: JSON (localized),
    city: JSON (localized),
    country: JSON (localized),
    zipCode: String
  }
  
  // Social Media
  facebook: String (URL)
  linkedin: String (URL)
  instagram: String (URL)
  twitter: String (URL)
  
  // Operating Hours
  businessHours: JSON (localized)
  
  // Logo & Branding
  logo: Media
  logoSymbol: Media
  favicon: Media
}
```

#### API Endpoints:
```
GET    /api/company-info                     // Get company info
PUT    /api/company-info                     // Update (Admin only)
```

---

### 9. Board Members & Management
**Collection Type**: `team-members`

#### Fields:
```javascript
{
  // Personal Info
  firstName: String (required)
  lastName: String (required)
  fullName: JSON (localized)
  
  // Position
  position: JSON (localized, required)
  department: Enum ["board", "executive", "management", "audit"]
  level: Enum ["c-level", "director", "manager", "staff"]
  
  // Bio
  bio: JSON (localized, rich text)
  education: JSON (localized array)
  experience: JSON (localized array)
  
  // Media
  photo: Media
  
  // Contact (optional)
  email: Email
  phone: String
  
  // Display
  order: Number
  active: Boolean
  featured: Boolean
}
```

#### API Endpoints:
```
GET    /api/team-members                     // Get all team members
GET    /api/team-members?filters[department][$eq]=board // Board members
GET    /api/team-members?sort=order:asc      // Sorted
POST   /api/team-members                     // Create (Admin)
PUT    /api/team-members/:id                 // Update (Admin)
DELETE /api/team-members/:id                 // Delete (Admin)
```

---

### 10. Site Settings
**Single Type**: `site-settings`

#### Fields:
```javascript
{
  // SEO Defaults
  defaultMetaTitle: JSON (localized)
  defaultMetaDescription: JSON (localized)
  defaultKeywords: JSON (localized array)
  
  // Contact Info
  primaryPhone: String
  primaryEmail: Email
  emergencyContact: String
  
  // Features
  maintenanceMode: Boolean
  showNewsSection: Boolean
  showCalculator: Boolean
  enableApplications: Boolean
  
  // Analytics
  googleAnalyticsId: String
  facebookPixelId: String
  
  // Notifications
  notificationEmail: Email
  alertRecipients: JSON (email array)
}
```

#### API Endpoints:
```
GET    /api/site-settings                    // Get settings
PUT    /api/site-settings                    // Update (Admin only)
```

---

## Authentication & Permissions

### User Roles:
1. **Public** - Can read published content, submit forms/applications
2. **Authenticated** - Can access protected content
3. **Editor** - Can create/edit content
4. **Admin** - Full access to all features

### JWT Authentication:
```
POST   /api/auth/local                       // Login
POST   /api/auth/local/register              // Register (if enabled)
GET    /api/users/me                         // Get current user
POST   /api/auth/forgot-password             // Request password reset
POST   /api/auth/reset-password              // Reset password
```

---

## File Upload

### Endpoints:
```
POST   /api/upload                           // Upload file
GET    /api/upload/files                     // List files
GET    /api/upload/files/:id                 // Get file info
DELETE /api/upload/files/:id                 // Delete file (Admin)
```

### Supported Formats:
- **Images**: JPG, PNG, WEBP, SVG
- **Documents**: PDF, DOC, DOCX, XLS, XLSX
- **Max Size**: 10MB per file (configurable)

---

## Localization (i18n)

### Configuration:
```javascript
// Supported locales
locales: ['mn', 'en', 'ru']
defaultLocale: 'mn'
```

### Usage:
```
GET /api/news-articles?locale=mn          // Mongolian content
GET /api/news-articles?locale=en          // English content
GET /api/news-articles?locale=ru          // Russian content
```

---

## Webhooks (Optional)

### Available Webhooks:
```javascript
// Trigger on new loan application
POST /webhooks/loan-application-submitted

// Trigger on contact form submission
POST /webhooks/contact-form-submitted

// Trigger on content publish
POST /webhooks/content-published
```

---

## Rate Limiting

### Limits:
- **Public API**: 100 requests/minute
- **Authenticated**: 500 requests/minute
- **Admin**: 1000 requests/minute

---

## Error Responses

### Standard Format:
```json
{
  "data": null,
  "error": {
    "status": 400,
    "name": "ValidationError",
    "message": "Invalid input data",
    "details": {
      "errors": [
        {
          "path": ["email"],
          "message": "Email is required"
        }
      ]
    }
  }
}
```

### Common Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

---

## Environment Variables

```env
# Server
HOST=0.0.0.0
PORT=1337
APP_KEYS=<generate-secure-keys>
API_TOKEN_SALT=<generate-secure-salt>
ADMIN_JWT_SECRET=<generate-secure-secret>
JWT_SECRET=<generate-secure-secret>

# Database
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=enkh_finance
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=<secure-password>
DATABASE_SSL=false

# AWS S3 (Production)
AWS_ACCESS_KEY_ID=<your-key>
AWS_ACCESS_SECRET=<your-secret>
AWS_REGION=ap-northeast-1
AWS_BUCKET=enkh-finance-media

# Email (for notifications)
EMAIL_PROVIDER=sendgrid
EMAIL_PROVIDER_API_KEY=<your-api-key>
EMAIL_DEFAULT_FROM=noreply@enkhfinance.mn
EMAIL_DEFAULT_REPLY_TO=support@enkhfinance.mn

# CORS
CLIENT_URL=https://enkhfinance.mn
CORS_ORIGIN=https://enkhfinance.mn

# Optional
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
SENTRY_DSN=<your-sentry-dsn>
```

---

## Installation & Setup

### 1. Install Strapi:
```bash
npx create-strapi-app@latest enkh-finance-backend
cd enkh-finance-backend
```

### 2. Configure Database:
```bash
# Install PostgreSQL adapter
npm install pg
```

### 3. Create Content Types:
- Use Strapi Admin UI to create all content types listed above
- Configure permissions for each role
- Set up i18n for localized fields

### 4. Install Plugins:
```bash
# Recommended plugins
npm install @strapi/plugin-i18n
npm install @strapi/plugin-graphql  # Optional
npm install @strapi/plugin-seo
```

### 5. Run Development Server:
```bash
npm run develop
```

### 6. Access Admin Panel:
```
http://localhost:1337/admin
```

---

## Frontend Integration Example

```typescript
// API client configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:1337/api';

// Fetch loan products
async function getLoanProducts(locale = 'mn') {
  const response = await fetch(
    `${API_BASE_URL}/loan-products?locale=${locale}&populate=*`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
  
  const { data } = await response.json();
  return data;
}

// Submit loan application
async function submitLoanApplication(applicationData) {
  const response = await fetch(
    `${API_BASE_URL}/loan-applications`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: applicationData }),
    }
  );
  
  const { data } = await response.json();
  return data;
}

// Fetch news articles (paginated)
async function getNewsArticles(locale = 'mn', page = 1, pageSize = 10) {
  const response = await fetch(
    `${API_BASE_URL}/news-articles?` +
    `locale=${locale}&` +
    `filters[status][$eq]=published&` +
    `sort=publishedDate:desc&` +
    `pagination[page]=${page}&` +
    `pagination[pageSize]=${pageSize}&` +
    `populate=*`,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );
  
  const { data, meta } = await response.json();
  return { articles: data, pagination: meta.pagination };
}
```

---

## Deployment Checklist

- [ ] Set up production database (PostgreSQL)
- [ ] Configure AWS S3 for media storage
- [ ] Set up email provider (SendGrid/AWS SES)
- [ ] Configure environment variables
- [ ] Enable SSL/HTTPS
- [ ] Set up CORS properly
- [ ] Configure rate limiting
- [ ] Set up monitoring (Sentry)
- [ ] Configure automated backups
- [ ] Set up CDN for media files
- [ ] Enable security plugins
- [ ] Configure firewall rules
- [ ] Set up CI/CD pipeline

---

## Security Best Practices

1. **Never expose admin credentials**
2. **Use environment variables** for all sensitive data
3. **Enable HTTPS** in production
4. **Set proper CORS** origins
5. **Sanitize all inputs** to prevent XSS/SQL injection
6. **Rate limit** public endpoints
7. **Regular backups** of database
8. **Keep Strapi updated** to latest stable version
9. **Use strong JWT secrets**
10. **Implement request validation**

---

## Support & Documentation

- **Strapi Docs**: https://docs.strapi.io
- **API Reference**: https://docs.strapi.io/dev-docs/api/rest
- **Community**: https://strapi.io/community

---

**Last Updated**: December 12, 2024
**Version**: 1.0.0
**Maintainer**: Enkh Finance Development Team
