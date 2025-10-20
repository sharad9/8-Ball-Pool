# Era Gas Login Page

A modern, professional login page for Era Gas company built with React, TypeScript, Vite, and Mantine UI.

## Features

- Modern and responsive design
- Built with React 18 and TypeScript
- Mantine UI component library for sleek UI components
- Gradient background with Era Gas branding
- Form validation
- Smooth animations and transitions
- Production-ready build with Vite

## Tech Stack

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Mantine UI** - Modern React component library
- **Tabler Icons** - Beautiful icon set

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── App.tsx          # Main app component with Mantine provider
│   ├── LoginPage.tsx    # Login page component
│   ├── main.tsx         # Application entry point
│   └── vite-env.d.ts    # Vite type definitions
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite configuration
└── postcss.config.cjs   # PostCSS configuration for Mantine
```

## Customization

The login page can be customized by modifying `src/LoginPage.tsx`. Key areas:

- **Colors**: Update the gradient colors in the background and button styles
- **Logo**: Replace the flame icon with your custom logo
- **Form Fields**: Add or modify form fields as needed
- **Theme**: Customize the Mantine theme in `src/App.tsx`

## License

Copyright 2024 Era Gas. All rights reserved.
