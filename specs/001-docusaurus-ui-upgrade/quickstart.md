# Quickstart Guide: Docusaurus UI Upgrade

**Feature**: Docusaurus UI Upgrade
**Created**: 2025-12-28
**Status**: Draft

## Overview

This guide provides a quick start for implementing the Docusaurus UI upgrade with modern, AI-native design elements including module cards and feature cards.

## Prerequisites

- Node.js and npm installed
- Docusaurus project set up in `frontend_book/`
- Basic knowledge of React and CSS Modules
- Access to the project repository

## File Structure

```
frontend_book/
├── src/
│   ├── pages/
│   │   └── index.js                 # Updated homepage
│   ├── components/
│   │   ├── HomepageFeatures/
│   │   │   ├── index.js            # Main features component
│   │   │   ├── Card.js             # Reusable card component
│   │   │   ├── CardGrid.js         # Responsive grid component
│   │   │   └── CTAButton.js        # Reusable CTA component
│   │   └── UI/
│   │       ├── Card/
│   │       │   ├── Card.module.css # Card-specific styles
│   │       │   └── index.js        # Card component
│   │       ├── Grid/
│   │       │   ├── Grid.module.css # Grid-specific styles
│   │       │   └── index.js        # Grid component
│   │       └── Button/
│   │           ├── Button.module.css # Button-specific styles
│   │           └── index.js        # Button component
│   └── css/
│       └── custom.css              # Global styles (updated)
```

## Implementation Steps

### 1. Update Custom CSS

Add design system variables to `frontend_book/src/css/custom.css`:

```css
/* Design System Variables */
:root {
  /* Colors - White/Soft-Gray Palette */
  --card-bg: #ffffff;
  --card-bg-hover: #f8f9fa;
  --section-bg: #f8fafc;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
  --border-color: #e2e8f0;
  --shadow-light: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
  --shadow-medium: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-hover: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);

  /* Typography */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  --font-size-2xl: 1.5rem;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 0.75rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;

  /* Borders & Radius */
  --border-radius-sm: 0.375rem;
  --border-radius-md: 0.75rem;
  --border-radius-lg: 1rem;
  --border-radius-xl: 1.5rem; /* 12-16px range */

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 300ms ease;
  --transition-slow: 500ms ease;
}
```

### 2. Create Card Component

Create `frontend_book/src/components/UI/Card/index.js`:

```jsx
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './Card.module.css';

export default function Card({ title, description, link, variant = 'module', icon, className }) {
  return (
    <div className={clsx(styles.card, styles[variant], className)}>
      <div className={styles.cardContent}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {link && (
          <Link to={link} className={styles.ctaButton}>
            Open Module →
          </Link>
        )}
      </div>
    </div>
  );
}
```

### 3. Create Card CSS Module

Create `frontend_book/src/components/UI/Card/Card.module.css`:

```css
.card {
  background: var(--card-bg);
  border-radius: var(--border-radius-xl);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-medium);
  transition: all var(--transition-normal);
  border: 1px solid var(--border-color);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
}

.module {
  /* Module card specific styles if needed */
}

.feature {
  /* Feature card specific styles if needed */
}

.cardContent {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.icon {
  margin-bottom: var(--spacing-md);
  font-size: var(--font-size-xl);
}

.title {
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-semibold);
  margin: 0 0 var(--spacing-sm) 0;
  color: var(--text-primary);
}

.description {
  font-size: var(--font-size-base);
  color: var(--text-secondary);
  margin: 0 0 var(--spacing-lg) 0;
  flex-grow: 1;
}

.ctaButton {
  display: inline-block;
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--ifm-color-primary);
  color: white;
  border-radius: var(--border-radius-md);
  text-decoration: none;
  font-weight: var(--font-weight-semibold);
  transition: var(--transition-fast);
  align-self: flex-start;
}

.ctaButton:hover {
  background: var(--ifm-color-primary-dark);
  color: white;
  text-decoration: none;
}
```

### 4. Update Homepage

Update `frontend_book/src/pages/index.js` to include the new sections:

```jsx
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Card from '@site/src/components/UI/Card';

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

function ModuleCardsSection() {
  const modules = [
    {
      id: 'ros2',
      title: 'ROS 2 Module',
      description: 'Master ROS 2 fundamentals, Python integration, URDF modeling, and humanoid robot control systems.',
      link: '/docs/modules/ros2/intro'
    },
    {
      id: 'digital-twin',
      title: 'Digital Twin Module',
      description: 'Explore physics simulation, Unity integration, sensor simulation, and virtual environment modeling.',
      link: '/docs/modules/digital-twin/intro'
    },
    {
      id: 'ai-brain',
      title: 'AI Brain Module',
      description: 'Learn NVIDIA Isaac Sim, Isaac ROS, navigation systems, and AI-powered robot perception.',
      link: '/docs/modules/isaac-ai-brain/intro'
    },
    {
      id: 'vla-systems',
      title: 'VLA Systems Module',
      description: 'Understand voice-to-action interfaces, cognitive planning, and autonomous humanoid systems.',
      link: '/docs/modules/vla-system/intro'
    }
  ];

  return (
    <section className={styles.modulesSection}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.sectionTitle}>What This Textbook Covers</h2>
            <p className={styles.sectionDescription}>
              Explore Physical AI, Humanoid Robots, ROS 2, Digital Twins, and VLA systems through our comprehensive modules.
            </p>
          </div>
        </div>
        <div className="row">
          {modules.map((module) => (
            <div key={module.id} className="col col--3">
              <Card
                title={module.title}
                description={module.description}
                link={module.link}
                variant="module"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCardsSection() {
  const features = [
    {
      id: 'ai-driven',
      title: 'AI-Driven Design',
      description: 'Leverage AI tools and techniques for enhanced learning experiences and adaptive content delivery.',
      icon: '🤖'
    },
    {
      id: 'interactive',
      title: 'Interactive Learning',
      description: 'Engage with hands-on exercises, simulations, and practical applications throughout the textbook.',
      icon: '🎓'
    },
    {
      id: 'industry',
      title: 'Industry-Aligned',
      description: 'Learn with real-world examples and best practices from the forefront of robotics and AI research.',
      icon: '🚀'
    }
  ];

  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.sectionTitle}>Why This Textbook is AI-Native & Future-Focused</h2>
          </div>
        </div>
        <div className="row">
          {features.map((feature) => (
            <div key={feature.id} className="col col--4">
              <Card
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                variant="feature"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Physical AI & Humanoid Robotics Textbook`}
      description="Master the future of robotics: humanoid robots, ROS 2, AI, simulation, VLA systems, hardware, and advanced AI for next-generation intelligent machines">
      <HomepageHeader />
      <main>
        <ModuleCardsSection />
        <FeatureCardsSection />
      </main>
    </Layout>
  );
}
```

## Responsive Design

The components are designed to be responsive:
- Module cards: 1 column on mobile, 2 on tablet, 4 on desktop
- Feature cards: 1 column on mobile, 2 on tablet, 3 on desktop

## Testing

1. Run the development server: `cd frontend_book && npm run start`
2. Verify the new sections appear on the homepage
3. Test responsive behavior on different screen sizes
4. Verify hover effects work correctly
5. Test all navigation links

## Deployment

1. Build the site: `npm run build`
2. Verify the build completes without errors
3. Test the production build locally: `npm run serve`
4. Deploy to your hosting platform