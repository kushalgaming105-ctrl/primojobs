# Design Document

## Overview

This design transforms the job board from a modal-based detail view to an inline expandable card system. Users will click job cards to expand them in-place, showing complete job information without popup interruptions. The design maintains all current functionality while improving the browsing experience through seamless inline interactions.

## Architecture

### Component Structure
```
JobBoard
├── Hero
├── FilterBar  
├── JobGrid
│   └── JobCard (Enhanced with inline expansion)
└── [JobDetailModal - REMOVED]
```

### State Management
- **Expanded Job State**: Track which job card is currently expanded (single selection)
- **Animation State**: Manage expansion/collapse transitions
- **Scroll Management**: Maintain appropriate scroll position during expansions

### Data Flow
1. User clicks job card → JobCard handles expansion internally
2. JobCard communicates expansion state to parent JobGrid
3. JobGrid ensures only one card is expanded at a time
4. JobCard renders inline details based on expansion state

## Components and Interfaces

### Enhanced JobCard Component
```typescript
interface JobCardProps {
  job: Job;
  isExpanded: boolean;
  onToggleExpand: (jobId: string) => void;
  featured?: boolean;
}
```

**Key Features:**
- Expandable/collapsible inline content
- Smooth height animations
- Complete job detail display
- Integrated application button
- Visual state indicators

### Updated JobGrid Component
```typescript
interface JobGridProps {
  jobs: Job[];
  loading?: boolean;
}
```

**Key Features:**
- Manages expanded state across all cards
- Ensures single card expansion
- Handles grid layout preservation
- Coordinates card interactions

### Removed Components
- `JobDetailModal` - Completely removed
- Modal-related state management
- Dialog overlay systems

## Data Models

### Job Card State
```typescript
interface JobCardState {
  isExpanded: boolean;
  isAnimating: boolean;
  expandedHeight?: number;
}
```

### Grid State
```typescript
interface JobGridState {
  expandedJobId: string | null;
  jobs: Job[];
  loading: boolean;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Card Expansion Behavior
*For any* job card, clicking on it when collapsed should expand it to show complete job details
**Validates: Requirements 1.1**

### Property 2: Complete Content Display
*For any* expanded job card, all required content elements (role overview, requirements, benefits, application button) should be present and visible
**Validates: Requirements 1.2**

### Property 3: Expansion Round Trip
*For any* job card, expanding and then collapsing should return the card to its original collapsed state
**Validates: Requirements 1.3**

### Property 4: Single Card Expansion
*For any* job grid with multiple cards, only one card can be in expanded state at any given time
**Validates: Requirements 1.5**

### Property 5: Scroll Position Preservation
*For any* card expansion or collapse, the scroll position should be maintained relative to the user's current view
**Validates: Requirements 2.3**

### Property 6: Animation Timing
*For any* card expansion or collapse animation, the transition should complete within 300ms
**Validates: Requirements 2.4**

### Property 7: Grid Layout Stability
*For any* card expansion or collapse, other cards in the grid should maintain their relative positions and not be disrupted
**Validates: Requirements 2.5**

### Property 8: Collapse Indicator Presence
*For any* expanded job card, a collapse indicator or button should be visible and functional
**Validates: Requirements 3.2**

### Property 9: Application Button Display
*For any* expanded job card with valid application data, the application button should be prominently displayed
**Validates: Requirements 4.1**

### Property 10: Application URL Handling
*For any* application button click, the system should open the correct application URL in a new tab
**Validates: Requirements 4.2**

### Property 11: Missing URL Handling
*For any* job without an application URL, the system should either hide the application button or show appropriate messaging
**Validates: Requirements 4.3**

### Property 12: JobBoard Expansion Handling
*For any* job selection in the JobBoard component, the inline expansion should work correctly without modal dependencies
**Validates: Requirements 5.2**

### Property 13: Data Display Completeness
*For any* job after refactoring, all job data fields should still be displayed correctly in the inline view
**Validates: Requirements 5.3**

## Error Handling

### Expansion Failures
- **Animation Interruption**: Handle cases where animations are interrupted by rapid clicking
- **State Synchronization**: Ensure expanded state remains consistent across components
- **Memory Management**: Properly clean up animation timers and event listeners

### Data Handling
- **Missing Job Data**: Gracefully handle jobs with incomplete information
- **Invalid URLs**: Validate application URLs before attempting to open them
- **Image Loading**: Handle company logo loading failures in expanded view

### Performance Considerations
- **Large Job Lists**: Optimize rendering for grids with many job cards
- **Animation Performance**: Use CSS transforms for smooth animations
- **Memory Usage**: Avoid memory leaks from expanded card content

## Testing Strategy

### Unit Testing
- Test individual JobCard expansion/collapse functionality
- Verify JobGrid state management for single card expansion
- Test application button behavior with various URL scenarios
- Validate data display completeness after modal removal

### Property-Based Testing
- Use **React Testing Library** for component testing
- Configure each property-based test to run a minimum of **100 iterations**
- Each property-based test must be tagged with: **Feature: inline-job-details, Property {number}: {property_text}**
- Test expansion behavior across randomly generated job data
- Verify single card expansion constraint with multiple simultaneous clicks
- Test scroll position maintenance across various viewport sizes
- Validate animation timing consistency across different browsers

### Integration Testing
- Test complete user flow from card click to application button interaction
- Verify grid layout stability during expansion/collapse cycles
- Test keyboard navigation and accessibility in expanded cards
- Validate responsive behavior across different screen sizes

### Visual Regression Testing
- Compare expanded card styling with original modal design
- Verify animation smoothness and timing
- Test visual state indicators for expanded/collapsed cards
- Validate grid layout preservation during state changes