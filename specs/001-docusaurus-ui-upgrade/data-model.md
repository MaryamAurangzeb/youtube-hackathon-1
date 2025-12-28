# Data Model: Docusaurus UI Upgrade

**Feature**: Docusaurus UI Upgrade
**Created**: 2025-12-28
**Status**: Draft

## Entity: Card

**Description**: Reusable card component for displaying content with title, description, and optional call-to-action

**Fields**:
- id: String (unique identifier)
- title: String (card title, required)
- description: String (card description, required)
- link: String (optional navigation link)
- variant: String (module|feature, default: module)
- icon: String (optional icon name/class)

**Validation Rules**:
- title must be 1-100 characters
- description must be 1-300 characters
- link must be a valid URL if provided
- variant must be one of allowed values

**Relationships**:
- Belongs to a CardGrid collection

## Entity: CardGrid

**Description**: Responsive grid layout component for displaying multiple cards

**Fields**:
- id: String (unique identifier)
- title: String (section title, optional)
- description: String (section description, optional)
- cards: Array of Card entities (required, min: 1, max: 10)
- layout: String (grid|list, default: grid)
- maxColumns: Number (max columns to display, default: 4)

**Validation Rules**:
- title must be 1-100 characters if provided
- cards array must contain 1-10 card entities
- maxColumns must be between 1-6

**Relationships**:
- Contains multiple Card entities

## Entity: CTAButton

**Description**: Call-to-action button component for navigation and interactions

**Fields**:
- id: String (unique identifier)
- text: String (button text, required)
- link: String (navigation link, required)
- variant: String (primary|secondary, default: primary)
- size: String (small|medium|large, default: medium)

**Validation Rules**:
- text must be 1-50 characters
- link must be a valid URL
- variant must be one of allowed values
- size must be one of allowed values

**Relationships**:
- Optionally belongs to a Card entity