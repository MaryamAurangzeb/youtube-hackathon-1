# Quickstart Guide: Docusaurus UI Upgrade (frontend_book)

**Feature**: 005-docusaurus-ui | **Date**: 2025-12-27 | **Plan**: [plan.md](./plan.md)

## Overview

This quickstart guide provides a rapid introduction to upgrading the Docusaurus UI for the Physical AI & Humanoid Robotics textbook. It covers the essential steps to customize the theme, implement modern design patterns, and enhance the user experience.

## Prerequisites

Before starting with the UI upgrade, ensure you have:

### System Requirements
- **Operating System**: macOS, Windows, or Linux
- **Node.js**: Version 18+ (LTS recommended)
- **npm or yarn**: Package manager for dependencies
- **Git**: Version control system
- **Code Editor**: VS Code or similar with JavaScript/React support

### Development Dependencies
- **Docusaurus CLI**: For development server and build commands
- **React Development Tools**: For debugging components
- **Browser Developer Tools**: For inspecting styles and responsive behavior
- **Design Tools**: Figma/Sketch (optional) for reference designs

### Required Knowledge
- Basic understanding of React and JSX
- CSS and CSS Modules knowledge
- Docusaurus framework basics
- Responsive design principles
- Accessibility guidelines (WCAG 2.1 AA)

## Setting Up the Development Environment

### 1. Install Node.js and Dependencies

```bash
# Check Node.js version (should be 18+)
node --version

# Navigate to frontend_book directory
cd frontend_book

# Install dependencies
npm install
```

### 2. Start Development Server

```bash
# Start development server
npm run start

# Or with specific port
npm run start --port 3000
```

### 3. Verify Current Setup

The development server should start and display the current Docusaurus site. Access it at `http://localhost:3000`.

## Basic UI Customization

### 1. Custom CSS Variables

Modify the custom CSS in `src/css/custom.css` to update the color scheme:

```css
/* src/css/custom.css */
:root {
  /* Primary colors - textbook theme */
  --ifm-color-primary: #1a5fb4;
  --ifm-color-primary-dark: #1754a1;
  --ifm-color-primary-darker: #164f98;
  --ifm-color-primary-darkest: #12407b;
  --ifm-color-primary-light: #2a6fc4;
  --ifm-color-primary-lighter: #3a7fd4;
  --ifm-color-primary-lightest: #4a90e4;

  /* Typography improvements */
  --ifm-font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --ifm-line-height-base: 1.6;
  --ifm-font-size-base: 16px;

  /* Spacing improvements */
  --ifm-spacing-horizontal: 1.5rem;
  --ifm-global-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);

  /* Code block improvements */
  --ifm-code-font-size: 90%;
  --docusaurus-highlighted-code-line-bg: rgba(0, 0, 0, 0.1);
}

/* Dark mode enhancements */
[data-theme='dark'] {
  --ifm-color-primary: #4dabf7;
  --ifm-color-primary-dark: #339af0;
  --ifm-color-primary-darker: #228be6;
  --ifm-color-primary-darkest: #1c7ed6;
  --ifm-color-primary-light: #66c5f9;
  --ifm-color-primary-lighter: #80d4fb;
  --ifm-color-primary-lightest: #99e2ff;
  --docusaurus-highlighted-code-line-bg: rgba(0, 0, 0, 0.3);

  /* Dark mode specific improvements */
  --ifm-background-color: #0d1117;
  --ifm-background-surface-color: #161b22;
  --ifm-text-color: #f0f6fc;
  --ifm-border-color: #30363d;
}
```

### 2. Update Homepage Hero Section

Create a modern hero section in `src/pages/index.js`:

```javascript
// src/pages/index.js
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <Heading as="h1" className={clsx('hero__title', styles.heroTitle)}>
            {siteConfig.title}
          </Heading>
          <p className={clsx('hero__subtitle', styles.heroSubtitle)}>
            {siteConfig.tagline}
          </p>
          <div className={styles.buttons}>
            <Link
              className="button button--secondary button--lg"
              to="/docs/intro">
              Start Learning - Physical AI & Robotics
            </Link>
            <Link
              className="button button--primary button--outline button--lg"
              to="/docs/modules/ros2/intro">
              Explore Modules →
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Physical AI & Humanoid Robotics`}
      description="Master the future of robotics: humanoid robots, ROS 2, AI, simulation, and advanced systems for next-generation intelligent machines">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
```

### 3. Update Hero Styles

Update the hero styles in `src/pages/index.module.css`:

```css
/* src/pages/index.module.css */
.heroBanner {
  padding: 4rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0d1117 0%, #161b22 100%);
  color: white;
  border-bottom: 1px solid var(--ifm-color-emphasis-200);
}

@media screen and (max-width: 996px) {
  .heroBanner {
    padding: 2rem;
  }
}

.heroContent {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.heroTitle {
  font-size: 3rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1rem;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.heroSubtitle {
  font-size: 1.25rem;
  line-height: 1.5;
  margin-bottom: 2rem;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.button {
  border-radius: 8px;
  font-weight: 600;
  padding: 0.75rem 1.5rem;
  transition: all 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: var(--ifm-global-shadow);
}

.button--outline {
  background: transparent;
  border: 2px solid var(--ifm-color-primary);
  color: var(--ifm-color-primary);
}

.button--outline:hover {
  background: var(--ifm-color-primary);
  color: white;
}

@media screen and (max-width: 768px) {
  .heroTitle {
    font-size: 2rem;
  }

  .heroSubtitle {
    font-size: 1rem;
  }

  .buttons {
    flex-direction: column;
    gap: 0.75rem;
  }

  .button {
    width: 100%;
    max-width: 300px;
  }
}
```

## Navigation Improvements

### 1. Update Navigation Colors

Enhance the navigation in `docusaurus.config.js`:

```javascript
// Excerpt from docusaurus.config.js - update themeConfig
themeConfig: {
  // ... existing config ...
  navbar: {
    title: 'Physical AI & Robotics',
    logo: {
      alt: 'Physical AI & Robotics Logo',
      src: 'img/logo.svg',
    },
    items: [
      // ... existing items ...
    ],
  },
  footer: {
    style: 'dark',
    links: [
      // ... existing links ...
    ],
    copyright: `Copyright © ${new Date().getFullYear()} Physical AI & Humanoid Robotics Textbook. Built with Docusaurus.`,
  },
  prism: {
    theme: prismThemes.github,
    darkTheme: prismThemes.dracula,
  },
},
```

### 2. Add Custom Navigation Styles

Add navigation improvements to `src/css/custom.css`:

```css
/* Navigation enhancements */
.navbar {
  background: var(--ifm-background-color);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--ifm-color-emphasis-200);
  padding: 0.75rem 0;
}

.navbar__brand {
  font-weight: 700;
}

.navbar__item {
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.navbar__item:hover {
  background: var(--ifm-color-emphasis-100);
}

.navbar__link--active {
  color: var(--ifm-color-primary);
  font-weight: 600;
}

/* Sidebar enhancements */
.menu {
  font-size: 0.9rem;
}

.menu__link {
  border-radius: 6px;
  margin: 2px 0;
  transition: all 0.2s ease;
}

.menu__link:hover {
  background: var(--ifm-color-emphasis-100);
}

.menu__link--active {
  background: var(--ifm-color-emphasis-200);
  color: var(--ifm-color-primary);
  font-weight: 600;
}

/* Documentation content enhancements */
.docItemContainer {
  max-width: 850px;
  padding: 0 1rem;
}

/* Code block enhancements */
.codeBlockContainer {
  border-radius: 8px;
  overflow: hidden;
  margin: 1rem 0;
}

/* Typography enhancements */
.markdown h1,
.markdown h2,
.markdown h3,
.markdown h4 {
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 1rem;
}

.markdown h1 {
  font-size: 2rem;
  border-bottom: 2px solid var(--ifm-color-emphasis-200);
  padding-bottom: 0.5rem;
}

.markdown h2 {
  font-size: 1.5rem;
  border-bottom: 1px solid var(--ifm-color-emphasis-200);
  padding-bottom: 0.3rem;
}

.markdown p {
  line-height: 1.7;
  margin-bottom: 1rem;
}

/* Table enhancements */
.markdown table {
  display: table;
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
}

.markdown table th,
.markdown table td {
  padding: 0.75rem;
  border: 1px solid var(--ifm-color-emphasis-200);
}

.markdown table th {
  background-color: var(--ifm-color-emphasis-100);
  font-weight: 600;
}

/* Blockquote enhancements */
.markdown blockquote {
  border-left: 4px solid var(--ifm-color-primary);
  background-color: var(--ifm-color-emphasis-100);
  padding: 1rem 1.5rem;
  margin: 1.5rem 0;
  border-radius: 0 8px 8px 0;
}

/* Button enhancements */
.button {
  border-radius: 6px;
  font-weight: 600;
  padding: 0.5rem 1rem;
  transition: all 0.2s ease;
  text-decoration: none !important;
}

.button:hover {
  text-decoration: none !important;
}
```

## Responsive Design Implementation

### 1. Create Responsive Utilities

Add responsive utility classes to `src/css/custom.css`:

```css
/* Responsive utilities */
.responsive-grid {
  display: grid;
  gap: 2rem;
}

@media (min-width: 768px) {
  .responsive-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

/* Mobile-friendly navigation */
@media (max-width: 996px) {
  .navbar-sidebar__brand {
    padding: 1rem;
  }

  .navbar-sidebar__items {
    padding: 1rem;
  }

  .menu {
    padding: 1rem 0;
  }
}

/* Accessibility enhancements */
.skip-to-content {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--ifm-color-primary);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
  z-index: 1000;
}

.skip-to-content:focus {
  top: 6px;
}
```

## Testing Your Changes

### 1. Development Testing

```bash
# Start development server
npm run start

# Test responsive behavior
# Press F12 to open developer tools
# Toggle device toolbar to test mobile/tablet layouts
```

### 2. Build Testing

```bash
# Build the site
npm run build

# Serve the built site locally
npm run serve
```

### 3. Accessibility Testing

- Use browser accessibility tools (axe DevTools, WAVE)
- Test with keyboard navigation (Tab, Shift+Tab)
- Verify color contrast ratios
- Test with screen readers

## Next Steps

### 1. Advanced Customizations
- Create custom components for specific textbook features
- Implement search enhancements
- Add interactive elements and widgets
- Create module-specific landing pages

### 2. Performance Optimization
- Optimize images and assets
- Implement lazy loading
- Minimize custom CSS and JavaScript
- Monitor loading performance

### 3. Content Integration
- Ensure all existing content displays properly with new styles
- Test different content types (code blocks, images, tables)
- Verify all links and navigation work correctly
- Test cross-module navigation

### 4. Quality Assurance
- Test across different browsers (Chrome, Firefox, Safari, Edge)
- Verify responsive behavior on various devices
- Check accessibility compliance
- Validate typography and spacing consistency

## Troubleshooting

### Common Issues

**Styles Not Loading**
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Restart development server
- Check CSS file paths

**Responsive Design Issues**
- Verify media queries are properly formatted
- Check viewport meta tag in Docusaurus config
- Test with actual devices, not just browser dev tools

**Navigation Problems**
- Verify all URLs are correct in docusaurus.config.js
- Check sidebar configuration in sidebars.js
- Ensure all navigation items have proper links

### Getting Help

- Check Docusaurus documentation: https://docusaurus.io/docs
- Review existing component examples
- Consult React and CSS resources
- Test incrementally to isolate issues