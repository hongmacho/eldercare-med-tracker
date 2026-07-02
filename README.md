# Eldercare Medication Tracker

An accessibility-first web application for elderly users (65+) to manage medications and for caregivers to monitor medication compliance in real-time.

## Overview

**Eldercare Medication Tracker** addresses a critical gap in healthcare: existing medication apps are designed for young, tech-savvy users and fail for elderly populations. This app prioritizes accessibility with large fonts (18pt+), high contrast (7:1 ratio), voice guidance, and simplified navigation specifically for seniors managing multiple medications.

**Key differentiators:**
- Elderly-first design (not just an add-on)
- Family-shared monitoring dashboard
- Voice input/output to minimize text entry
- WCAG 2.2 AAA compliance
- Caregiver real-time alerts for missed medications

## Features

### Core Features
- ✅ Large, high-contrast UI (WCAG AAA compliant)
- ✅ Voice guidance for medication reminders
- ✅ Simple medication logging with date/time tracking
- ✅ Medication history and compliance tracking
- ✅ Caregiver dashboard (read-only)
- ✅ Push notifications for missed medications
- ✅ Responsive web design (mobile-first)

### Planned Features
- QR code scanning for automatic medication recognition
- Emergency call button
- Fall detection alerts (future)
- Integration with Korean healthcare systems (pharmacy data, hospital records)

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 16, React 19, TypeScript |
| **Styling** | Tailwind CSS v4, shadcn/ui |
| **Database** | SQLite + Drizzle ORM |
| **Authentication** | Session-based (SMS auth planned) |
| **Deployment** | Vercel (recommended) or self-hosted |

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- SQLite (included with most systems)

### Installation

```bash
# Clone the repository
git clone https://github.com/hongmacho/eldercare-med-tracker.git
cd eldercare-med-tracker

# Install dependencies
npm install

# Setup environment
cp .env.local.example .env.local

# Initialize database
npm run db:push

# Seed database with sample data (optional)
npm run db:seed
```

### Running the App

```bash
# Development server (http://localhost:3000)
npm run dev

# Production build
npm run build
npm start

# Type checking
npx tsc --noEmit

# Linting
npm run lint
```

## Project Structure

```
eldercare-med-tracker/
├── app/                          # Next.js App Router
│   ├── api/                      # API endpoints
│   │   ├── auth/                # Authentication
│   │   ├── medications/          # Medication CRUD
│   │   └── medication-logs/      # Medication tracking
│   ├── auth/                     # Auth UI pages
│   ├── elderly/                  # Elderly user app
│   │   ├── dashboard/            # Main dashboard
│   │   ├── medications/          # Medication management
│   │   └── history/              # Compliance history
│   └── caregiver/                # Caregiver monitoring app
│       ├── dashboard/            # Real-time compliance view
│       └── reports/              # Compliance reports
├── components/                   # Reusable UI components
│   ├── elderly/                  # Elderly-specific components
│   └── caregiver/                # Caregiver-specific components
├── lib/                          # Utilities and helpers
│   ├── db/                       # Database client and schema
│   ├── auth/                     # Authentication utilities
│   └── services/                 # Business logic
├── public/                       # Static assets
└── config/                       # Configuration files
```

## Database Schema

**Users** - Elderly users and caregivers
**Medications** - Medication catalog (name, dosage, frequency)
**MedicationLogs** - Daily medication intake records
**CaregiverRelationships** - Links between elderly users and caregivers

See `lib/db/schema.ts` for full schema definition.

## API Endpoints

### Medications
- `GET /api/medications` - List user's medications
- `POST /api/medications` - Add new medication
- `PUT /api/medications/:id` - Update medication
- `DELETE /api/medications/:id` - Remove medication

### Medication Logs
- `GET /api/medication-logs` - Get compliance history
- `POST /api/medication-logs` - Record medication taken
- `GET /api/medication-logs/stats` - Get compliance statistics

### Caregiver Dashboard
- `GET /api/caregiver/dashboard` - Real-time compliance status
- `GET /api/caregiver/reports/:userId` - Detailed compliance report

## Accessibility (WCAG 2.2 AAA)

This app follows WCAG 2.2 AAA standards optimized for elderly users:

| Criterion | Implementation |
|-----------|-----------------|
| Font Size | 18pt minimum for body text, 24pt for labels |
| Color Contrast | 7:1 minimum ratio (AAA) |
| Touch Targets | 48px × 48px minimum |
| Navigation | Maximum 2-3 steps to any feature |
| Language | Simple Korean (grade 4 reading level) |
| Audio | Voice prompts for all interactions |

## Configuration

### Environment Variables

```env
# Database
DATABASE_URL=./eldercare.db

# App
NODE_ENV=development
NEXT_PUBLIC_APP_NAME=Eldercare Medication Tracker

# Authentication (future)
SMS_PROVIDER_API_KEY=your_key_here
```

## Development Workflow

### Code Style
- TypeScript strict mode
- Immutable data patterns
- Repository pattern for data access
- Explicit error handling

### Testing
- Unit tests (Jest)
- Integration tests for API endpoints
- E2E tests for critical user flows
- Target: 80%+ coverage

```bash
# Run tests
npm test

# Watch mode
npm test -- --watch

# Coverage report
npm test -- --coverage
```

## Building & Deployment

### Local Build
```bash
npm run build
npm start
```

### Deployment to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Setup
1. Set `DATABASE_URL` in Vercel environment variables
2. Configure serverless function timeout for DB operations
3. Enable WAL mode for SQLite concurrency

## Security

- ✅ Environment variables for sensitive data
- ✅ Parameterized database queries (Drizzle ORM)
- ✅ Input validation on all API endpoints
- ✅ Session-based authentication
- ✅ HTTPS enforced in production
- ✅ HIPAA-relevant PHI handling (encrypted at rest)

## Compliance

This app complies with Korean healthcare regulations:
- **의료법 (Medical Act)**: Personal health data handling
- **개인정보보호법 (PIPA)**: Privacy law compliance
- **전자금융거래법**: Secure transaction handling

**Important:** This app is NOT a medical device and does NOT provide medical advice. Always consult healthcare professionals for medical decisions.

## Screenshots

[Screenshots directory coming soon - showing elderly UI, caregiver dashboard]

## License

MIT License - see LICENSE file for details

## Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support & Feedback

- 📧 Email: support@eldercare.app (coming soon)
- 📱 Issues: [GitHub Issues](https://github.com/hongmacho/eldercare-med-tracker/issues)
- 🐛 Bug Reports: Use GitHub Issues with detailed reproduction steps

## Roadmap

- **Sprint 1-3** ✅ Elderly app (medication logging, history, basic notifications)
- **Sprint 4** 🔄 Caregiver dashboard and real-time sync
- **Sprint 5** 📋 QR code scanning and advanced features
- **Sprint 6** 🚀 Performance optimization and compliance preparation

## Acknowledgments

- Built with [Next.js](https://nextjs.org/), [shadcn/ui](https://ui.shadcn.com/), and [Drizzle ORM](https://orm.drizzle.team/)
- Accessibility guidance from WCAG 2.2 and elderly UX research
- Korean healthcare system integration planning

---

**Last Updated:** July 2, 2026  
**Status:** Beta (active development)  
**Version:** 1.0.0-beta
