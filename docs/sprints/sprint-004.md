# PPB — Sprint 004

## Sprint Information

- Date: Wednesday, December 9, 2026
- Objective: Implement the desktop hero section.
- Start time: 3:03:24 PM WAT
- Scheduled finish: 4:50 PM WAT
- Final checkpoint: 4:51:42 PM WAT
- Planned duration: 1h 46m 36s
- Recorded duration: 1h 48m 18s
- Reported breaks: None
- Estimated working time: 1h 48m 18s
- Schedule overrun: 1m 42s
- Objective status: Partially achieved

## Activity Log

| Time (WAT) | Activity |
|---|---|
| 15:03–15:06 | Sprint planning and previous documentation corrections |
| 15:06–15:37 | Hero content development and HTML implementation |
| 15:37–15:50 | Copy refinement, CTA links and social link structure |
| 15:50–16:11 | Decorative shape exploration and hero stylesheet setup |
| 16:11–16:44 | Organic shapes, colour mixing, ARIA and decorative dot implementation |
| 16:44–16:51 | CSS Grid debugging and refinement |

Activity intervals are approximate and based on conversation
checkpoints rather than independently monitored coding time.

## Achievements

- Developed the initial hero text content.
- Established descriptive component class names.
- Implemented CTA link destinations.
- Scaffolded social profile links.
- Created the hero-specific stylesheet.
- Created an organic decorative shape using CSS.
- Explored colour mixing using existing design tokens.
- Implemented a 16-dot decorative grid.
- Revisited CSS Grid container and item relationships.
- Explored accessibility considerations for decorative elements.

## Technical Decisions

### CSS Decorative Shapes

Use CSS border-radius to create organic shapes instead
of downloading decorative image assets.

Benefits:
- Reduced dependency on external assets.
- Direct control over appearance and dimensions.
- Easier integration with the existing design system.

### CSS Colour Mixing

Explored color-mix() using sRGB and existing design tokens
to create lighter shades of the accent colour.

### Decorative Dot Grid

Use CSS Grid to arrange 16 circular elements into
four columns and four rows.

## Challenges and Resolutions

- Initially applied Grid properties to individual spans
  rather than their parent container.
- Resolved by separating container and item declarations.
- Professional portrait was unavailable.
- Continued implementing decorative elements independently.

## Outstanding Tasks

- Complete hero HTML semantic corrections.
- Complete social links and icons.
- Position the bubble and decorative dots.
- Verify equal spacing between dots.
- Implement portrait placeholder.
- Implement professional capability badge.
- Implement hero typography and desktop layout.
- Test responsive behaviour.

## Retrospective

The sprint achieved partial hero implementation and
introduced several useful CSS and accessibility concepts.

The original desktop hero completion objective was not met.
Further development was deferred due to time constraints
and fatigue.

Documentation and version control were deferred to
the beginning of Sprint 005.
