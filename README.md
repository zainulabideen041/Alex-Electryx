# ElectryX ⚡

A modern, responsive web application built with React, TypeScript, and Vite, featuring a beautiful UI powered by Shadcn/UI components and smooth animations.

## 🚀 Live Demo

**[View Live Application](https://electryx.vercel.app)**

## ✨ Features

- **Modern UI/UX**: Built with Shadcn/UI components and Radix UI primitives
- **Smooth Animations**: Powered by Framer Motion and GSAP
- **Responsive Design**: Fully responsive across all devices
- **Type-Safe**: Written in TypeScript for better developer experience
- **Fast Performance**: Optimized with Vite for lightning-fast builds
- **Dark Mode Support**: Theme switching with next-themes
- **Form Validation**: React Hook Form with Zod schema validation
- **Smooth Scrolling**: Enhanced user experience with Lenis smooth scroll

## 🛠️ Tech Stack

### Core
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server

### UI & Styling
- **Tailwind CSS** - Utility-first CSS framework
- **Shadcn/UI** - Re-usable component library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icon library

### Animation & Interactions
- **Framer Motion** - Production-ready motion library
- **GSAP** - Professional-grade animation
- **Lenis** - Smooth scroll library

### State & Forms
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Performant form handling
- **Zod** - Schema validation

### Routing
- **React Router DOM** - Client-side routing

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Mechanic Ui"
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Build

### Production Build
```bash
npm run build
```

### Development Build
```bash
npm run build:dev
```

### Preview Production Build
```bash
npm run preview
```

## 📝 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview production build |

## 📁 Project Structure

```
Mechanic Ui/
├── public/              # Static assets
├── src/                 # Source files
│   ├── assets/         # Images, fonts, etc.
│   ├── components/     # React components
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   └── main.tsx        # Application entry point
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── tailwind.config.ts  # Tailwind configuration
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## 🎨 Component Library

This project uses **Shadcn/UI** components, which are:
- Accessible and customizable
- Built on top of Radix UI
- Styled with Tailwind CSS
- Copy-paste friendly

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS v3 with custom configuration. See `tailwind.config.ts` for theme customization.

### TypeScript
TypeScript is configured with strict mode enabled. See `tsconfig.json` for compiler options.

### ESLint
ESLint is configured for React and TypeScript. Run `npm run lint` to check for issues.

## 🌐 Deployment

This project is deployed on **Vercel**. Any push to the main branch will trigger an automatic deployment.

### Deploy Your Own

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

## 👨‍💻 Development

### Adding New Components

This project uses Shadcn/UI. To add new components:

```bash
npx shadcn@latest add <component-name>
```

### Code Style

- Use TypeScript for all new files
- Follow the existing component structure
- Use Tailwind CSS for styling
- Ensure components are accessible

## 📄 License

This project is private and proprietary.

## 👥 Author

**Myntrix Technologies**

## 🙏 Acknowledgments

- [Shadcn/UI](https://ui.shadcn.com/) for the amazing component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Vercel](https://vercel.com/) for hosting

---

**Live URL**: [https://electryx.vercel.app](https://electryx.vercel.app)
