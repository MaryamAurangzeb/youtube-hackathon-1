# Quickstart Guide: UI Module Cards

**Feature**: UI Module Cards
**Created**: 2025-12-28
**Status**: Draft

## Overview

This guide provides a quick start for implementing horizontal module cards with responsive grid layout for a professional textbook dashboard UI.

## Prerequisites

- Docusaurus project set up in `frontend_book/`
- Basic knowledge of React and CSS Modules
- Access to the project repository

## File Structure

```
frontend_book/
├── src/
│   ├── components/
│   │   ├── ModuleCard/
│   │   │   ├── index.js            # Module card component
│   │   │   └── styles.module.css   # Card-specific styles
│   │   ├── ModuleGrid/
│   │   │   ├── index.js            # Responsive grid component
│   │   │   └── styles.module.css   # Grid-specific styles
│   │   └── ModuleSection/
│   │       ├── index.js            # Section with title and grid
│   │       └── styles.module.css   # Section-specific styles
```

## Implementation Steps

### 1. Create Module Card Component

Create `frontend_book/src/components/ModuleCard/index.js`:

```jsx
import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

export default function ModuleCard({ title, description, link, className }) {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.cardContent}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.buttonContainer}>
          <Link to={link} className={styles.openButton}>
            Open Module →
          </Link>
        </div>
      </div>
    </div>
  );
}
```

### 2. Create Module Card Styles

Create `frontend_book/src/components/ModuleCard/styles.module.css`:

```css
.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  padding: 1.5rem;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s ease;
}

.card:hover {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.cardContent {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.title {
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  color: #1e293b;
  flex-grow: 1;
}

.description {
  font-size: 1rem;
  color: #64748b;
  margin: 0 0 1.5rem 0;
  line-height: 1.6;
  flex-grow: 1;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.buttonContainer {
  align-self: flex-start;
}

.openButton {
  display: inline-block;
  padding: 0.5rem 1rem;
  background: #1a5fb4;
  color: white;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.openButton:hover {
  background: #1754a1;
  color: white;
  text-decoration: none;
}
```

### 3. Create Module Grid Component

Create `frontend_book/src/components/ModuleGrid/index.js`:

```jsx
import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function ModuleGrid({ children, className }) {
  return (
    <div className={clsx(styles.grid, className)}>
      {children}
    </div>
  );
}
```

### 4. Create Module Grid Styles

Create `frontend_book/src/components/ModuleGrid/styles.module.css`:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

/* Tablet */
@media (max-width: 996px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
```

### 5. Create Module Section Component

Create `frontend_book/src/components/ModuleSection/index.js`:

```jsx
import React from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';

export default function ModuleSection({ title, children, className }) {
  return (
    <section className={clsx(styles.section, className)}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <h2 className={styles.sectionTitle}>{title}</h2>
          </div>
        </div>
        <div className="row">
          <div className="col col--12">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
```

### 6. Create Module Section Styles

Create `frontend_book/src/components/ModuleSection/styles.module.css`:

```css
.section {
  padding: 4rem 0;
}

.sectionTitle {
  text-align: center;
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 3rem;
  color: #1e293b;
}

/* Responsive adjustments */
@media (max-width: 996px) {
  .section {
    padding: 3rem 0;
  }

  .sectionTitle {
    font-size: 1.75rem;
  }
}

@media (max-width: 768px) {
  .section {
    padding: 2rem 0;
  }

  .sectionTitle {
    font-size: 1.5rem;
  }
}
```

### 7. Update Homepage to Use New Components

Update `frontend_book/src/components/HomepageFeatures/index.js` to use the new components:

```jsx
import React from 'react';
import clsx from 'clsx';
import ModuleCard from '@site/src/components/ModuleCard';
import ModuleGrid from '@site/src/components/ModuleGrid';
import ModuleSection from '@site/src/components/ModuleSection';
import styles from './styles.module.css';

// Module data structure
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

export default function HomepageFeatures() {
  return (
    <ModuleSection title="Explore All Modules">
      <ModuleGrid>
        {modules.map((module) => (
          <ModuleCard
            key={module.id}
            title={module.title}
            description={module.description}
            link={module.link}
          />
        ))}
      </ModuleGrid>
    </ModuleSection>
  );
}
```

## Testing

1. Run the development server: `cd frontend_book && npm run start`
2. Verify the module cards display as horizontal rectangles
3. Test responsive behavior on different screen sizes
4. Verify the grid shows 4 cards on desktop, 2 on tablet, 1 on mobile
5. Test that the "Open Module" button is properly positioned at bottom-left
6. Verify all navigation links work correctly

## Deployment

1. Build the site: `npm run build`
2. Verify the build completes without errors
3. Test the production build locally: `npm run serve`
4. Deploy to your hosting platform