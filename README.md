# Room Homepage - React Implementation

![Room Homepage Preview](./design/desktop-preview.jpg)

## Overview

This is a modern, responsive e-commerce homepage built with React, Vite, and Tailwind CSS. The project features an interactive image slider, smooth animations, and a mobile-first responsive design that adapts beautifully to all screen sizes.

## Features

- **Interactive Image Slider**: Navigate through product images with smooth transitions
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing
- **Modern UI Components**: Clean, minimalist design with hover effects
- **Keyboard Navigation**: Use arrow keys to navigate the slider
- **Auto-play Slider**: Automatically cycles through images with pause on interaction
- **Mobile Menu**: Radix UI powered mobile navigation with smooth animations
- **Performance Optimized**: Built with Vite for fast development and production builds

## Technologies Used

- **React 18.2.0** - Modern JavaScript library for building user interfaces
- **Vite 5.0.0** - Fast build tool and development server
- **Tailwind CSS 3.3.5** - Utility-first CSS framework
- **Radix UI** - Accessible, unstyled UI components for the mobile menu
- **PostCSS & Autoprefixer** - CSS processing and vendor prefixing
- **League Spartan Font** - Custom Google Fonts integration

## Design Features

- **Custom CSS Variables** - Consistent design tokens for colors, typography, and spacing
- **Smooth Animations** - CSS transitions and transforms for enhanced UX
- **Glass Effect Components** - Modern backdrop blur effects
- **Hover States** - Interactive feedback on all clickable elements
- **Mobile-First Approach** - Responsive design starting from mobile screens

## Responsive Breakpoints

- **Mobile**: Up to 1023px
- **Desktop**: 1024px and above
- **Container Max-Width**: 1024px (max-w-5xl) for optimal reading experience

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation with mobile menu
│   ├── HeroSection.jsx     # Main slider and content area
│   ├── AboutSection.jsx    # About furniture section
│   └── HomePage.jsx        # Main page component
├── index.css              # Global styles and design tokens
└── main.jsx              # React application entry point
```

## Key Components

### HeroSection
- Interactive image slider with 3 product showcases
- Navigation arrows positioned at the image/content boundary
- Slide indicators for mobile devices
- Auto-play functionality with manual override
- Keyboard navigation support

### Header
- Responsive navigation with mobile hamburger menu
- Radix UI Dialog component for accessible mobile menu
- Smooth animations and backdrop blur effects

### AboutSection
- Three-column layout showcasing furniture information
- Hover effects on images with subtle scaling
- Responsive design adapting to single column on mobile

## Submitting your solution

Submit your solution on the platform for the rest of the community to see. Follow our ["Complete guide to submitting solutions"](https://medium.com/frontend-mentor/a-complete-guide-to-submitting-solutions-on-frontend-mentor-ac6384162248) for tips on how to do this.

Remember, if you're looking for feedback on your solution, be sure to ask questions when submitting it. The more specific and detailed you are with your questions, the higher the chance you'll get valuable feedback from the community.

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd room-homepage-master
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## Customization

### Design Tokens
All design tokens are defined in `src/index.css` using CSS custom properties:
- Colors: `--color-white`, `--color-grey-500`, etc.
- Typography: `--font-family-primary`, font weights
- Spacing: `--spacing-xs` through `--spacing-2xl`
- Shadows and border radius values

### Tailwind Configuration
Custom configurations can be found in `tailwind.config.js` for extending the default Tailwind theme.

## Features Implemented

Responsive design for all screen sizes  
Interactive image slider with smooth transitions  
Keyboard navigation (arrow keys)  
Auto-play slider with manual override  
Mobile-friendly navigation menu  
Hover states for all interactive elements  
Accessible components using Radix UI  
Performance optimized with Vite  
Modern CSS with Tailwind utilities  
Custom animations and transitions  

## Technical Decisions

- **React Hooks**: Used `useState` and `useEffect` for state management and side effects
- **Vite**: Chosen for fast development experience and optimized builds
- **Tailwind CSS**: Utility-first approach for rapid UI development
- **Radix UI**: Ensures accessibility compliance for interactive components
- **CSS Custom Properties**: Maintains consistent design system
- **Mobile-First**: Responsive design approach starting from smallest screens

## Acknowledgments

This project is based on a challenge from [Frontend Mentor](https://www.frontendmentor.io). Frontend Mentor challenges help developers improve their coding skills by building realistic projects.

**Have fun exploring the code!** 
