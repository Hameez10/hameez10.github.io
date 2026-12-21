# Personal Portfolio Website Documentation

## Table of Contents
- [Overview](#overview)
- [Target Audience](#target-audience)
- [Design System](#design-system)
- [Accessibility Features](#accessibility-features)
- [Component Standards](#component-standards)
- [Tag System](#tag-system)
- [User Experience Considerations](#user-experience-considerations)
- [Technical Implementation](#technical-implementation)

## Overview

This documentation outlines the construction and design principles of Hameez Iqbal's personal portfolio website. The site serves as a professional showcase of skills, projects, and experiences while maintaining high standards of accessibility and user experience.

## Target Audience

The website is designed for:
- Potential employers and recruiters
- Professional network connections
- Academic institutions
- Fellow developers and students
- Community organizations and civic engagement groups

User personas considered:
1. **Tech Recruiter**
   - Limited time for review
   - Needs quick access to technical skills and experience
   - Interested in project demonstrations

2. **Academic Advisor**
   - Focused on academic achievements
   - Interested in research and coursework
   - Values detailed project documentation

3. **Community Leader**
   - Interested in civic engagement
   - Looking for leadership experience
   - Values social impact projects

## Design System

### Color Scheme
```css
:root {
    --primary-color: #FF6B6B;    /* Warm, engaging accent */
    --accent-color: #4ECDC4;     /* Cool, professional complement */
    --warm-bg: #FFF9F4;          /* Soft background */
    --text-dark: #2D3436;        /* Primary text */
    --text-light: #636E72;       /* Secondary text */
}
```

### Typography
- Primary Font: 'Inter' with system fallbacks
- Font Scale:
  - Headings: 2.5rem, 1.5rem, 1.2rem
  - Body: 1rem (16px)
  - Tags: 0.85rem
  - Meta text: 0.9rem

## Accessibility Features

1. **Color Contrast**
   - Body text uses dark gray on a light background
   - Interactive elements have distinct hover states
   - No color-only information conveyance

2. **Navigation**
   - Keyboard accessible navigation
   - Focus indicators on menu controls and links
   - Consistent navigation structure
   - Collapsible menu below 900px

3. **Images and Media**
   - Alt text for all images
   - No auto-playing media
   - Preloaded critical assets
   - Responsive image sizing
   - Embedded LinkedIn and Instagram posts for social media presence
   - Social media embeds use official platform embed features

4. **Semantic HTML**
   - Proper heading hierarchy
   - ARIA labels where needed
   - Semantic HTML5 elements
   - Meaningful link text

## Component Standards

### Navigation Bar
- Fixed position for easy access
- Responsive design with mobile menu
- Active state indicators
- Consistent across all pages
- Includes "Canada" page between "Media" and "Cool Stuff"

### Project Cards
- Structured information hierarchy
- Achievement indicators
- Consistent spacing
- Clear call-to-action links
- Hover effects for interactivity
- Interactive "Try Now" buttons for web-based tools
- Projects ordered from most recent to oldest

### Game Cards (Canada Page)
- Icon-based visual identification
- Title and description layout
- Primary and secondary button styles
- Responsive grid (3 columns desktop, 1 column mobile)
- Hover effects with elevation
- Direct navigation to games

### Tag System
- Semantic categorization
- Visual consistency
- Hover interactions
- Color-coded categories

## Tag System

### Base Tag Structure
```css
.tech-tag {
    display: inline-block;
    padding: 6px 12px;
    border-radius: 15px;
    font-size: 0.85rem;
    font-weight: 500;
    transition: all 0.3s ease;
}
```

### Tag Categories
1. **Programming Languages**
   - Consistent color scheme per language
   - Example: Python (blue), Java (orange)

2. **Frameworks & Tools**
   - Visual distinction from languages
   - Framework-specific branding colors

3. **Skills & Domains**
   - Grouped by area of expertise
   - Consistent color families

4. **Institutions**
   - Branded colors where applicable
   - Clear visual hierarchy

### Tag Usage Rules
1. Always use both base class and specific class:
   ```html
   <span class="tech-tag tag-python">Python</span>
   ```
2. Maintain consistent naming convention:
   - Base class: `tech-tag`, `experience-tag`, or `skill-tag`
   - Category prefix: `tag-`
   - Specific identifier: `python`, `java`, etc.

3. Color Implementation:
   ```css
   .tag-{category} {
       --tag-rgb: R, G, B;
       background-color: rgba(var(--tag-rgb), 0.1-0.15);
       color: rgb(var(--tag-rgb));
       font-weight: 500; /* For better readability */
   }
   ```

4. Readability Guidelines:
   - Light colors (yellow, cyan) use darker text for contrast
   - Background opacity adjusted (0.1-0.15) for visibility
   - Font weight increased (500-600) for better legibility
   - All tags tested for WCAG AA contrast compliance

## User Experience Considerations

### Performance
1. **Asset Optimization**
   - Compressed profile image
   - Lazy-loaded media embeds
   - Minimal external dependencies

2. **Loading Strategy**
   - Progressive enhancement
   - Above-the-fold prioritization
   - Lazy loading for images

### Responsive Design
1. **Breakpoints**
   ```css
   /* Mobile */
   @media (max-width: 768px) {
       /* Mobile-specific styles */
   }

   /* Tablet */
   @media (min-width: 769px) and (max-width: 1024px) {
       /* Tablet-specific styles */
   }

   /* Desktop */
   @media (min-width: 1025px) {
       /* Desktop-specific styles */
   }
   ```

2. **Container Sizing**
   ```css
   .container {
       max-width: 1200px;
       margin: 0 auto;
       padding: 2rem;
   }
   ```

### Interactive Elements
1. **Hover States**
   - Scale transformations
   - Color transitions
   - Shadow effects
   - 300ms transition duration

2. **Focus States**
   - Visible focus rings on navigation controls
   - Keyboard navigation support
   - Escape closes the mobile menu

## Technical Implementation

### File Structure
```
root/
├── styles/
│   ├── tags.css          # Comprehensive tag styling system
│   ├── navbar.css        # Navigation bar styles
│   └── footer.css        # Footer styles
├── components/
│   ├── navbar.html       # Centralized navigation component
│   └── footer.html       # Centralized footer component
├── assets/
│   └── images/           # Image assets
├── js/
│   ├── navbar.js         # Dynamic navbar loader
│   ├── footer.js         # Dynamic footer loader
│   └── activity-points.js # Activity calculator logic
├── index.html
├── about.html
├── experience.html
├── projects.html
├── media.html
├── cool-stuff.html
├── contact.html
├── canada.html                          # Canadian civic education hub page
├── TravelingSalesmanAlgorithm.html      # Route Optimizer tool
├── activity-points.html                 # Activity Point Calculator
├── how-bill-becomes-law.html           # Canadian legislative process interactive guide
├── government-responsibilities.html     # Federal/Provincial/Municipal responsibilities reference
├── government-responsibilities-game.html # Drag-and-drop civic knowledge game
├── house-of-commons-roles.html          # Match roles to responsibilities game
├── house-of-commons-quotes.html         # Match quotes to roles game
├── day-in-the-chamber.html              # Timeline game for Commons sitting day
├── commons-roles-bingo.html             # 3×3 bingo game for parliamentary roles
└── canadian-honours-quiz.html          # Canadian honours eligibility quiz
```

### CSS Methodology
- Component-based organization
- Shared utility classes
- CSS custom properties for theming
- Mobile-first approach

### JavaScript Usage
- Minimal dependency on JavaScript
- Progressive enhancement
- Event delegation
- Performance optimization

### Version Control
- Git-based workflow
- Semantic commit messages
- Feature branch organization
- Regular backup commits

## Maintenance Guidelines

1. **Adding New Tags**
   - Follow existing color scheme
   - Update tags.css
   - Test contrast ratios (WCAG AA minimum)
   - Adjust background opacity (0.1-0.15) for visibility
   - Use darker text colors for light backgrounds
   - Update documentation

2. **New Projects**
   - Use consistent card structure
   - Follow tag guidelines
   - Maintain spacing standards
   - Update achievement indicators
   - Add "Try Now" button for interactive tools
   - Order projects from most recent to oldest

3. **Content Updates**
   - Maintain heading hierarchy
   - Follow accessibility guidelines
   - Test responsive layouts
   - Validate HTML structure
   - Ensure navbar and footer consistency across all pages

4. **Experience Entries**
   - Format: Most recent to oldest
   - Include company colors
   - List tools with proper tag classes
   - Keep descriptions concise (1-2 lines)
   - Include location and work type (Hybrid/On-site/Remote)

5. **Media Page Content**
   - Professional highlights with news articles
   - LinkedIn post embeds using official embed feature
   - Instagram post embeds for visual content
   - Responsive grid layout for social media posts
   - Posts displayed in chronological order (most recent first)

6. **Cool Stuff Interactive Tools**
   - **How a Bill Becomes Law**: Clickable flow diagram with detailed explanations for each stage
   - **Who's Responsible? Reference**: Topic-based cards with search, filters, and detailed drawers
   - **Who's Responsible? Game**: Drag-and-drop game with balanced rounds, scoring, and save/share
   - **Who Does What? — House of Commons**: Drag-and-drop game matching roles to responsibilities with learning/strict modes
   - **Who Said This? — Commons Edition**: Quiz game matching parliamentary quotes to roles with historical context
   - **A Day in the Chamber**: Timeline game ordering events and identifying roles in a Commons sitting day
   - **Commons Roles Bingo**: Lightweight 3×3 bingo game with definitions, functions, and hints
   - **Canadian Honours Quiz**: Interactive eligibility quiz for Canadian awards
   - All tools use consistent design system and are fully responsive
   - Games include localStorage for personal progress tracking (no leaderboards)
   - Share functionality via Web Share API with fallback options

7. **Canada Page**
   - Centralized hub for all Canadian civic education games and tools
   - Links to How a Bill Becomes Law and the other civic tools
   - Responsive grid layout displaying the civic games and tools with:
     - Game icons and titles
     - Descriptive text
     - Direct navigation buttons
   - Consistent card-based design with hover effects
   - Alternating button colors for visual variety 