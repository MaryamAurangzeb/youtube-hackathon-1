# Data Model: UI Module Cards

**Feature**: UI Module Cards
**Created**: 2025-12-28
**Status**: Draft

## Entity: ModuleCard

**Description**: Horizontal rectangle card component for displaying module information with title, description, and navigation button

**Fields**:
- id: String (unique identifier)
- title: String (module title, required)
- description: String (module description, 2-3 lines max)
- link: String (navigation link, required)
- className: String (additional CSS classes, optional)

**Validation Rules**:
- title must be 1-100 characters
- description must be 1-300 characters and limited to 2-3 lines
- link must be a valid URL
- content must fit within horizontal rectangle constraints

**Relationships**:
- Belongs to a ModuleGrid collection

## Entity: ModuleGrid

**Description**: Responsive grid layout component for displaying multiple module cards

**Fields**:
- id: String (unique identifier)
- children: Array of ModuleCard entities (required, min: 1, max: 20)
- maxColumns: Number (max columns to display: 4 for desktop, 2 for tablet, 1 for mobile)
- className: String (additional CSS classes, optional)

**Validation Rules**:
- children array must contain 1-20 module card entities
- maxColumns must be 1, 2, or 4

**Relationships**:
- Contains multiple ModuleCard entities

## Entity: ModuleSection

**Description**: Section component containing title and module grid

**Fields**:
- id: String (unique identifier)
- title: String (section title: "Explore All Modules", required)
- children: ModuleGrid entity (required)
- className: String (additional CSS classes, optional)

**Validation Rules**:
- title must be exactly "Explore All Modules"
- children must be a valid ModuleGrid entity

**Relationships**:
- Contains one ModuleGrid entity