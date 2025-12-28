# Implementation Plan: UI Module Cards

**Feature**: UI Module Cards
**Created**: 2025-12-28
**Status**: Draft
**Author**: Claude Code
**Branch**: 002-ui-module-cards

## Technical Context

### Known Information
- **Platform**: Docusaurus-based textbook website (frontend_book/)
- **Design Requirements**: Clean, professional EdTech UI with horizontal rectangle cards
- **Layout Requirements**: Responsive grid (4 desktop, 2 tablet, 1 mobile)
- **Card Content**: Module title, 2-3 line description, blue "Open Module →" button
- **Styling Requirements**: White background, rounded corners, subtle shadow, no overflow
- **Section Title**: "Explore All Modules" (centered)
- **Current Issue**: Cards are vertically oriented instead of horizontal rectangles

### Unknown Information
*(All unknowns have been resolved through research in research.md)*

## Constitution Check

### Alignment with Core Principles
- ✅ **Technical Accuracy**: Implementation will maintain content accuracy while improving UI
- ✅ **Clear Pedagogy**: UI improvements will enhance content presentation without changing pedagogical value
- ✅ **Spec-Driven Development**: Following structured planning approach as required
- ✅ **Modular Design**: Components will be reusable and maintainable
- ✅ **Reproducible Content**: Implementation will be documented and reproducible

### Technology Stack Compliance
- ✅ **Docusaurus**: Plan uses Docusaurus-compatible approaches
- ✅ **Modern Styling**: Will implement with CSS Modules as specified
- ✅ **Responsive Design**: Mobile-first approach as required

## Gates

### Gate 1: Technical Feasibility
**Status**: PASS - Docusaurus supports custom components and responsive layouts

### Gate 2: Design Compliance
**Status**: PASS - Plan aligns with specified design requirements

### Gate 3: Architectural Consistency
**Status**: PASS - Implementation maintains Docusaurus architecture

## Phase 0: Research

### Research Task 1: Current Card Component Structure
**Objective**: Identify current card component file and structure to understand what needs to be fixed

### Research Task 2: Current Grid Implementation
**Objective**: Determine current grid layout approach and responsiveness

### Research Task 3: Module Data Structure
**Objective**: Understand module data format to ensure proper card content display

### Research Task 4: Current Styling Approach
**Objective**: Determine current CSS framework and styling to ensure consistency

## Phase 1: Design & Architecture

### 1.1 File Structure Design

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

### 1.2 Component Design

#### Module Card Component
- **Props**: title, description, link, className
- **Features**: Horizontal rectangle layout, consistent height, content alignment
- **Styling**: CSS Modules for encapsulation

#### Module Grid Component
- **Props**: children, maxColumns, className
- **Features**: Responsive layout (4/2/1 columns), consistent spacing
- **Styling**: CSS Modules with responsive breakpoints

#### Module Section Component
- **Props**: title, children, className
- **Features**: Centered section title, proper spacing
- **Styling**: CSS Modules for section layout

### 1.3 Styling Strategy

#### CSS Modules Approach
- **Encapsulation**: Each component has its own CSS module file
- **Consistency**: Shared variables for colors, typography, spacing
- **Maintainability**: Scoped styles prevent conflicts

#### Responsive Design Implementation
- **Desktop**: 4 cards per row
- **Tablet**: 2 cards per row
- **Mobile**: 1 card per row
- **Breakpoints**: Standard Docusaurus responsive breakpoints

### 1.4 Content Structure

#### Module Card Content
- **Title**: Bold, large font (consistent across all cards)
- **Description**: 2-3 lines max, properly truncated if needed
- **Button**: Primary blue "Open Module →" aligned at bottom-left

## Phase 2: Implementation Steps

### Step 2.1: Research and Discovery
1. **Locate current components**: Find existing card/grid implementation
2. **Analyze current structure**: Understand current layout and styling
3. **Document current issues**: Identify specific problems with vertical layout
4. **Map requirements**: Match current structure to new requirements

### Step 2.2: Component Development
1. **Create ModuleCard component**: Build horizontal rectangle card
   - Implement consistent height with flexbox or grid
   - Add proper content alignment (title, description, button)
   - Add styling for white background, rounded corners, subtle shadow
   - Ensure button is positioned at bottom-left
2. **Create ModuleGrid component**: Build responsive grid layout
   - Implement 4/2/1 column layout for desktop/tablet/mobile
   - Add proper spacing between cards
   - Ensure responsive behavior works correctly
3. **Create ModuleSection component**: Build section with centered title
   - Add "Explore All Modules" heading
   - Add proper section spacing and alignment

### Step 2.3: Styling Implementation
1. **Create component-specific styles**: CSS Modules for each component
   - ModuleCard.module.css
   - ModuleGrid.module.css
   - ModuleSection.module.css
2. **Implement responsive design**: Add media queries for different screen sizes
3. **Add visual styling**: Implement white background, rounded corners, subtle shadow

### Step 2.4: Content Integration
1. **Update module display**: Integrate new components with module data
2. **Add content formatting**: Ensure titles are bold and large, descriptions are 2-3 lines max
3. **Verify button placement**: Ensure "Open Module →" button is at bottom-left

### Step 2.5: Responsive Design
1. **Desktop responsiveness**: Ensure 4 cards per row display properly
2. **Tablet responsiveness**: Verify 2 cards per row layout
3. **Mobile responsiveness**: Confirm 1 card per row layout
4. **Spacing consistency**: Maintain proper spacing across all screen sizes

### Step 2.6: Quality Assurance
1. **Layout validation**: Verify cards are horizontal rectangles, not vertical
2. **Overflow prevention**: Ensure no content overflows or causes stretched height
3. **Alignment verification**: Confirm consistent card height and alignment
4. **Design compliance**: Verify clean EdTech/textbook UI aesthetic

## Phase 3: Validation Checklist

### 3.1: Layout Validation
- [ ] Cards display as horizontal rectangles (not tall or vertical)
- [ ] Grid layout shows 4 cards per row on desktop
- [ ] Grid layout shows 2 cards per row on tablet
- [ ] Grid layout shows 1 card per row on mobile
- [ ] All cards have equal height
- [ ] Proper spacing between cards is maintained

### 3.2: Content Validation
- [ ] Module titles are bold and large font
- [ ] Descriptions are 2-3 lines max without overflow
- [ ] "Open Module →" button is blue and aligned at bottom-left
- [ ] Section title "Explore All Modules" is centered

### 3.3: Design Validation
- [ ] Cards have white background
- [ ] Cards have soft rounded corners
- [ ] Cards have subtle box shadow
- [ ] No rotated or vertical text is present
- [ ] Proper padding and spacing inside cards
- [ ] Clean EdTech/textbook UI aesthetic achieved

### 3.4: Functionality Validation
- [ ] No content overflows or causes stretched height
- [ ] Consistent card height and alignment maintained
- [ ] Responsive layout adjusts appropriately on resize
- [ ] All navigation links function correctly
- [ ] No layout issues on different screen sizes

### 3.5: Docusaurus Compatibility
- [ ] Components integrate properly with Docusaurus
- [ ] No conflicts with existing styling
- [ ] Performance is acceptable
- [ ] All existing functionality remains intact

## Key Design Decisions

### Component Architecture
- **Modular Components**: Create separate components for card, grid, and section for reusability
- **CSS Modules**: Use CSS Modules for style encapsulation and prevent conflicts
- **Responsive First**: Design responsive layout from the start

### Layout Approach
- **Flexbox/Grid**: Use CSS Grid for main layout, Flexbox for card content alignment
- **Equal Height**: Implement equal card heights using CSS Grid or flexbox alignment
- **Content Positioning**: Position button at bottom-left using CSS positioning/flexbox

### Styling Approach
- **CSS Custom Properties**: Define design system variables for consistency
- **Component-Specific Styles**: Use CSS Modules for component encapsulation
- **Responsive Breakpoints**: Use standard breakpoints for desktop/tablet/mobile

## Risk Mitigation

### Technical Risks
- **CSS Conflicts**: Use CSS Modules to prevent style conflicts
- **Performance Impact**: Keep components lightweight and optimize rendering
- **Docusaurus Compatibility**: Test thoroughly to ensure no breaking changes

### Design Risks
- **Inconsistent Styling**: Use design system approach with shared variables
- **Responsive Issues**: Test across multiple screen sizes and devices
- **Content Overflow**: Implement proper text truncation and overflow handling

## Success Criteria Validation

- **SC-001**: 95% of users can identify the "Open Module" button within 2 seconds
  - Achieved by prominent blue button placement at bottom-left
- **SC-002**: Cards maintain horizontal rectangle aspect ratio across all screen sizes
  - Achieved by proper CSS layout with consistent height/width ratio
- **SC-003**: Grid layout correctly displays 4/2/1 cards per row
  - Achieved by responsive CSS Grid with appropriate breakpoints
- **SC-004**: Text content is readable without overflow
  - Achieved by proper text truncation and layout constraints
- **SC-005**: Section title is clearly visible and centered
  - Achieved by proper heading styling and centering