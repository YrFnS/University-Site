# University CMS

A full-featured university content management system built with Next.js, featuring a public-facing website and a comprehensive admin dashboard for managing all university content.

## Features

### Public Website
- Dynamic homepage with hero slides, stats counters, faculty/program showcases, news, events, testimonials, and partners
- Faculty and department pages with detailed information
- Programs listing with filtering by degree type
- Staff directory with search and filter
- News and events system with categories and featured items
- Research centers and publications
- Admissions information and downloadable forms
- Careers listings with application workflow
- Contact form with location maps
- Arabic (RTL) language support
- Responsive design with dark mode

### Admin Dashboard
- Role-based authentication and authorization
- Dashboard with real-time statistics and charts
- Content management for all public-facing entities
  - Pages with drag-and-drop section builder
  - Faculties, departments, and programs
  - Staff directory management
  - News and events with rich text editing
  - Research centers and publications
  - Hero slides and statistics
  - Testimonials and partners
  - Announcements and alerts
- Menu builder with nested items
- Media library with folder organization
- Form builder with custom fields
- User management with roles and permissions
- SEO management per entity
- Contact form submissions inbox
- Audit log for tracking changes
- Settings management

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) components
- **Database**: SQLite via [Prisma ORM](https://www.prisma.io/)
- **Auth**: Custom token-based HMAC authentication
- **State**: Zustand stores
- **Forms**: React Hook Form + Zod validation
- **Rich Text**: MDXEditor
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+ or Bun
- npm, yarn, pnpm, or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/YrFnS/university-site.git
cd university-site

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Environment Setup

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
```

### Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push the schema to create the database
npx prisma db push
```

### Seed Data (Optional)

```bash
# Seed the database with sample data
npx tsx src/scripts/seed.ts
```

### Run the Development Server

```bash
npm run dev
# or
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Login

Navigate to `/admin/login` and log in with the seeded admin credentials:
- Email: `admin@university.edu`
- Password: `admin123`

## Project Structure

```
├── prisma/
│   └── schema.prisma          # Database schema
├── public/
│   ├── images/                # Static images
│   └── uploads/               # User uploads
├── src/
│   ├── app/
│   │   ├── (public)/          # Public-facing pages
│   │   ├── admin/             # Admin dashboard pages
│   │   └── api/               # API routes
│   ├── components/
│   │   ├── admin/             # Admin UI components
│   │   ├── public/            # Public UI components
│   │   └── ui/                # Shared shadcn/ui components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities, auth, DB client
│   ├── scripts/               # Seed scripts
│   └── stores/                # Zustand state stores
├── .env.example               # Environment template
├── .gitignore
├── components.json            # shadcn/ui config
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
└── tsconfig.json
```

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:push` | Push Prisma schema to database |
| `npm run db:generate` | Generate Prisma client |
| `npm run db:migrate` | Run database migrations |
| `npm run db:reset` | Reset database migrations |

## License

[MIT](LICENSE)
