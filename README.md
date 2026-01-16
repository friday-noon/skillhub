# SkillHub Platform 🔄  
**A modern community-driven skill exchange platform**

## Developed by Ogx  

SkillHub is a modern, responsive web application that enables users to exchange skills and knowledge in a trusted community environment. Built with React, TypeScript, and modern web technologies.

---

## Features

SkillHub enables users to exchange skills and knowledge in a trusted community environment.

### Core Features
- **Profile Management**: Manage your skills, availability, and preferences
- **Skill Matching**: Search and find users with complementary skills
- **Swap Requests**: Request skill exchanges with other users
- **Real-time Status**: Track user availability and swap status
- **Admin Moderation**: Comprehensive admin tools for platform management
- **Feedback System**: Rate and review skill exchanges
- **Responsive Design**: Works seamlessly across all devices

---

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Vite** - Fast build tooling and HMR
- **React Router** - Client-side routing

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Custom Design System** - Neon-themed dark mode interface

### State Management
- **React Context** - Authentication and user status
- **React Query** - Server state management

### Code Quality
- **ESLint** - Code linting
- **TypeScript** - Static type checking
- **Best Practices** - Clean code architecture with constants, types, and utilities

---

## Project Structure

```
src/
├── assets/          # Static assets (currently empty - text-based UI)
├── components/      # Reusable React components
│   ├── ui/         # UI primitives from Radix
│   ├── Navigation.tsx
│   ├── SkillFilter.tsx
│   └── UserCard.tsx
├── constants/       # Application constants
├── context/         # React context providers
├── data/           # Mock data for development
├── hooks/          # Custom React hooks
├── lib/            # Library utilities
├── pages/          # Page components
├── types/          # TypeScript type definitions
├── utils/          # Helper functions
├── App.tsx         # Main app component
├── main.tsx        # Application entry point
└── index.css       # Global styles
```

---

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd skill-swap
```

2. Install dependencies:
```bash
npm install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
bun dev
```

4. Open your browser:
```
http://localhost:5173
```

### Build for Production

```bash
npm run build
# or
bun run build
```

### Preview Production Build

```bash
npm run preview
# or
bun preview
```

---

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Organization

The codebase follows modern React best practices:

- **Components**: Modular, reusable components
- **Types**: Centralized TypeScript definitions
- **Constants**: Single source of truth for app constants
- **Utils**: Pure utility functions
- **Mock Data**: Centralized mock data for development

### Styling Guidelines

- Uses Tailwind CSS utility classes
- Custom design system with neon theme
- Dark mode optimized
- Responsive breakpoints
- Animation and transition utilities

---

## Key Features Explained

### Authentication System
- Context-based auth management
- Protected routes
- Role-based access (user/admin)

### User Profiles
- Customizable skill sets
- Availability scheduling
- Rating system
- Status management

### Skill Exchange
- Smart skill matching
- Request/response workflow
- Message system
- Status tracking

### Admin Panel
- User management
- Activity monitoring
- Report handling
- Platform analytics

---

## Contributing

This project follows clean code principles:

1. Use TypeScript for type safety
2. Follow ESLint rules
3. Keep components small and focused
4. Use constants instead of magic values
5. Write descriptive variable names
6. Comment complex logic
7. Test your changes

---

## License

Copyright © 2026 Ogx. All rights reserved.

---

## Contact

For questions or support, please open an issue in the repository.

---

**Built with ❤️ by Ogx**
