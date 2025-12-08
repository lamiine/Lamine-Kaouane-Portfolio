# Lamine Kaouane Portfolio

## Overview

A premium, Swiss-style minimalist portfolio website for Lamine Kaouane, a brand designer and creative consultant based in Algiers, Algeria. The site showcases branding and design services, portfolio projects, pricing information, and contact functionality. Built as a single-page application with React and Vite, focusing on clean typography, elegant animations, and professional presentation.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

- **Dec 8, 2025**: Major code cleanup - removed unused files and consolidated codebase for better maintainability

## File Structure

```
test-main/
├── components/         # Reusable UI components
│   ├── Contact.tsx     # Footer with contact info and links
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section for home page
│   └── Layout.tsx      # Main layout wrapper
├── pages/              # Route page components
│   ├── About.tsx       # About page with bio
│   ├── Contact.tsx     # Contact form page
│   ├── Home.tsx        # Landing page
│   ├── Portfolio.tsx   # Portfolio grid
│   ├── Pricing.tsx     # Pricing tiers
│   ├── ProjectDetail.tsx # Individual project view
│   ├── ServiceDetail.tsx # Individual service view
│   └── Services.tsx    # Services listing
├── public/             # Static assets
│   ├── robots.txt      # SEO crawling rules
│   └── sitemap.xml     # Site map for search engines
├── App.tsx             # Main app with routing
├── constants.ts        # Static data (projects, services, bio, socials)
├── index.html          # HTML entry with meta tags and CDN links
├── index.tsx           # React entry point
└── types.ts            # TypeScript interfaces
```

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript
- **Routing**: React Router DOM v6 with nested routes
- **Styling**: Tailwind CSS (CDN) with Inter and Manrope fonts
- **Build Tool**: Vite 6
- **Icons**: Lucide React

### Data Management
- **Static Data**: All content in `constants.ts` (projects, services, bio, socials)
- **Types**: Centralized in `types.ts` (Project, Service, SocialLink)
- **No Backend**: Pure frontend application

### Design System
- **Typography**: Inter (body), Manrope (display)
- **Color Scheme**: Neutral palette (50-950 shades)
- **Layout**: Mobile-first responsive design

## External Dependencies

### Core Dependencies
- react (v19.2.0)
- react-dom (v19.2.0)
- react-router-dom (v6.22.3)
- lucide-react (v0.554.0)

### Development Dependencies
- vite (v6.2.0)
- @vitejs/plugin-react (v5.0.0)
- typescript (v5.8.2)

### External Resources (CDN)
- Tailwind CSS
- Google Fonts (Inter, Manrope)

## Contact Integration
- **Email**: Uses `mailto:` links for contact form submission
