# Data Model: Docusaurus UI Upgrade (frontend_book)

**Feature**: 005-docusaurus-ui | **Date**: 2025-12-27 | **Plan**: [plan.md](./plan.md)

## Overview

This data model defines the UI components and design elements for the Docusaurus UI upgrade project. The model focuses on the visual and interaction patterns that will enhance the user experience of the Physical AI & Humanoid Robotics textbook.

## Core UI Components

### Hero Component
Represents the homepage banner section with title, subtitle, and call-to-action.

**Attributes:**
- `id` (string): Unique identifier for the hero component
- `theme` (enum): ['dark', 'light', 'auto'] - Theme variant for the hero
- `title` (string): Main title text
- `subtitle` (string): Subtitle or tagline text
- `ctaText` (string): Call-to-action button text
- `ctaUrl` (string): URL for the call-to-action button
- `backgroundStyle` (object): CSS properties for background styling
- `typographyStyle` (object): Typography properties for text elements
- `spacing` (object): Padding, margin, and layout spacing properties

**Relationships:**
- 1 to 1 Page: Each hero component belongs to a page
- 1 to many Buttons: Hero may contain multiple CTA buttons

### Navigation Component
Represents the navigation system including top navigation and sidebar navigation.

**Attributes:**
- `id` (string): Unique identifier for the navigation component
- `type` (enum): ['top', 'sidebar', 'breadcrumb'] - Type of navigation
- `items` (array): List of navigation items with labels and URLs
- `activeItem` (string): Currently active navigation item
- `responsiveBehavior` (object): Behavior for different screen sizes
- `styling` (object): CSS properties for navigation styling
- `mobileBehavior` (enum): ['collapsible', 'hamburger', 'tabs'] - Mobile navigation pattern

**Relationships:**
- 1 to many Pages: Navigation links to multiple pages
- 1 to 1 Page: Each page has one primary navigation context

### Typography System
Defines the font families, sizes, weights, and spacing for consistent text presentation.

**Attributes:**
- `id` (string): Unique identifier for the typography system
- `fontFamily` (string): Primary font family stack
- `fontSizes` (object): Mapping of size names to pixel values (h1, h2, h3, body, small)
- `fontWeights` (object): Mapping of weight names to numeric values (light, regular, medium, bold)
- `lineHeights` (object): Mapping of element types to line height ratios
- `letterSpacing` (object): Mapping of element types to letter spacing values
- `textStyles` (object): Predefined text style combinations

**Relationships:**
- 1 to many Components: Typography system applies to multiple UI components
- 1 to many Pages: Typography system applies to all pages

### Layout System
Defines the grid system, spacing tokens, and component arrangements.

**Attributes:**
- `id` (string): Unique identifier for the layout system
- `breakpoints` (object): Screen size breakpoints for responsive design
- `spacingScale` (array): Spacing scale for consistent padding/margin
- `gridSystem` (object): Grid properties (columns, gutters, alignment)
- `containerWidths` (object): Maximum container widths for different screen sizes
- `zIndices` (object): Z-index values for layering components
- `transitions` (object): Standard transition properties

**Relationships:**
- 1 to many Components: Layout system applies to multiple UI components
- 1 to many Pages: Layout system applies to all pages

## Design Tokens

### Color Palette
Defines the color scheme for the UI.

**Attributes:**
- `id` (string): Unique identifier for the color palette
- `primary` (object): Primary color and variants (dark, light, contrast)
- `secondary` (object): Secondary color and variants
- `neutral` (object): Neutral colors for backgrounds and text
- `accent` (object): Accent colors for highlights and CTAs
- `error` (object): Error state colors
- `success` (object): Success state colors
- `warning` (object): Warning state colors

### Spacing System
Defines consistent spacing values.

**Attributes:**
- `id` (string): Unique identifier for the spacing system
- `scale` (array): Spacing scale (e.g., [0, 4, 8, 16, 24, 32, 48, 64])
- `baseUnit` (number): Base spacing unit in pixels
- `compoundSpacings` (object): Predefined compound spacing values

### Breakpoint System
Defines responsive design breakpoints.

**Attributes:**
- `id` (string): Unique identifier for the breakpoint system
- `mobile` (number): Mobile breakpoint in pixels
- `tablet` (number): Tablet breakpoint in pixels
- `desktop` (number): Desktop breakpoint in pixels
- `largeDesktop` (number): Large desktop breakpoint in pixels

## Module-Specific Components

### Module Navigation Card
Represents a card for module navigation with visual indicators.

**Attributes:**
- `id` (string): Unique identifier for the module card
- `moduleName` (string): Name of the module
- `moduleDescription` (string): Brief description of the module
- `moduleUrl` (string): URL to the module's main page
- `chapterCount` (integer): Number of chapters in the module
- `progress` (float): User progress percentage (0.0-1.0)
- `status` (enum): ['not-started', 'in-progress', 'completed']
- `visualStyle` (object): Styling properties for the card

**Relationships:**
- 1 to 1 Module: Each card represents a specific module
- 1 to many Chapters: Module card links to multiple chapters

### Chapter Navigation Item
Represents a navigation item for a specific chapter.

**Attributes:**
- `id` (string): Unique identifier for the chapter item
- `chapterTitle` (string): Title of the chapter
- `chapterUrl` (string): URL to the chapter page
- `chapterNumber` (integer): Sequential number of the chapter
- `module` (string): Parent module identifier
- `readTime` (integer): Estimated reading time in minutes
- `status` (enum): ['not-started', 'in-progress', 'completed']
- `difficulty` (enum): ['beginner', 'intermediate', 'advanced']

**Relationships:**
- 1 to 1 Module: Each chapter belongs to a specific module
- 1 to many Pages: Chapter may span multiple pages

## Component Relationships

```
Page 1 → Hero Component
Page 1 → Navigation Component
Page 1 → Typography System
Page 1 → Layout System

Navigation Component 1 → Many Module Navigation Cards
Module Navigation Card 1 → Many Chapter Navigation Items
Typography System 1 → Many UI Components
Layout System 1 → Many UI Components
```

## Design System Integration

### Docusaurus Component Mapping
- Hero Component → Docusaurus Homepage Header
- Navigation Component → Docusaurus Navbar and Sidebar
- Typography System → Docusaurus Markdown and Content Components
- Layout System → Docusaurus Page Layout Components

### Theme Configuration
- Custom CSS variables for color and spacing
- Component styling overrides
- Responsive behavior configuration
- Accessibility settings

## Validation Rules

### Hero Component Validation
- `title` must not be empty
- `ctaText` must be descriptive
- Background contrast must meet accessibility standards (4.5:1 minimum)
- Component must be responsive across all breakpoints

### Navigation Component Validation
- All navigation items must have valid URLs
- Active item must be highlighted appropriately
- Mobile navigation must be functional
- Navigation hierarchy must be clear and logical

### Typography System Validation
- Font sizes must be appropriate for content type
- Line heights must be readable (1.4-1.7 range)
- Color contrast must meet accessibility standards
- Hierarchy must be visually clear

### Layout System Validation
- All breakpoints must be defined
- Spacing scale must be consistent
- Grid system must be responsive
- Container widths must be appropriate for content

## State Transitions

### Navigation States
```
inactive → hover → active (user interaction)
inactive → focused (keyboard navigation)
active → visited (after navigation)
```

### Component States
```
default → hover → active → disabled (interactive elements)
loading → success → error (for async operations)
```

## Accessibility Attributes

### Semantic HTML Structure
- Proper heading hierarchy (h1 → h6)
- Semantic elements (nav, main, aside, footer)
- Landmark roles for screen readers
- Proper label associations for form elements

### ARIA Attributes
- ARIA roles for complex components
- ARIA states for dynamic content
- ARIA labels for accessibility
- Keyboard navigation support