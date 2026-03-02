# Wonderzyme Attendance System

A flexible, mobile-compatible attendance system for tracking employee time in/out data, work descriptions, and total hours.

## Features

- 📋 **Employee Profile Management** - Add and manage employee profiles with ID, position, and department
- ⏰ **Attendance Tracking** - Record time in/out with automatic total hours calculation
- 🌙 **Overnight Shift Support** - Handles shifts that cross midnight
- 📊 **Employee Summary** - View all employees, today's attendance, and complete logs
- 🔍 **Search & Filter** - Search employee records by name
- 📱 **Mobile Responsive** - Works seamlessly on desktop and mobile devices
- 🎨 **Green & Yellow Theme** - Branded color palette matching Wonderzyme

## Tech Stack

- **React 18** with TypeScript
- **React Router** for navigation
- **React Context API** for state management
- **Tailwind CSS v4** for styling
- **Vite** for build tooling
- **Lucide React** for icons

## Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm

### Installation

```bash
# Install dependencies
npm install
# or
pnpm install
```

### Development

```bash
# Start development server
npm run dev
# or
pnpm dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build
# or
pnpm build
```

## Deployment on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Quick Deploy

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import your repository on [Vercel](https://vercel.com/new)
3. Vercel will automatically detect the settings and deploy your app
4. Your app will be live on a Vercel URL!

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Setup

No environment variables are required for basic functionality. The app uses local state management via React Context.

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # UI component library
│   │   │   ├── AttendanceForm.tsx
│   │   │   ├── AttendanceTable.tsx
│   │   │   ├── EmployeeList.tsx
│   │   │   ├── EmployeeProfileForm.tsx
│   │   │   └── Header.tsx
│   │   ├── context/          # React Context
│   │   │   └── AttendanceContext.tsx
│   │   ├── pages/            # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── AttendanceRecordsPage.tsx
│   │   │   └── EmployeeSummaryPage.tsx
│   │   ├── types/            # TypeScript types
│   │   │   └── employee.ts
│   │   ├── App.tsx           # Main app component
│   │   └── routes.tsx        # React Router config
│   ├── styles/               # Global styles
│   └── main.tsx              # App entry point
├── index.html
├── package.json
├── vercel.json               # Vercel configuration
└── vite.config.ts            # Vite configuration
```

## Pages

- **Entry (/)** - Add employee profiles and record attendance
- **Records (/records)** - Search and view employee attendance history
- **Summary (/summary)** - Employee statistics, today's attendance, and all logs

## License

Private - Wonderzyme Internal Use

## Support

For issues or questions, contact the development team.
