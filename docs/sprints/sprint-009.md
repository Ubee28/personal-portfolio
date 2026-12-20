# PPB — Sprint 009

## Session Details

- Period: December 16–20, 2026
- Session type: Intermittent development sessions
- Start and finish timestamps: Incomplete
- Estimated working time: Unmeasured
- Break durations: Unconfirmed
- Target launch: December 27, 2026
- Branch: feature/portfolio-v6-1

## Objective

Establish the Version 6 design direction, redesign
the desktop navigation and implement a persistent,
accessible light and dark theme system.

## Activities and Achievements

### Requirements and Design

- Selected Version 6 as the design foundation.
- Established the seven public website sections.
- Retained light mode as the default theme.
- Refined the portfolio's visual identity.
- Moved engineering details into project case studies.

### Design System

- Established primitive and semantic colour tokens.
- Introduced dark-theme colour tokens.
- Implemented theme-dependent colour overrides.
- Updated component styles to reference semantic tokens.

### Navigation

- Updated navigation links and their ordering.
- Refined container dimensions and spacing.
- Implemented the theme toggle button.
- Refined the resume download button.
- Implemented sticky navigation.
- Resolved unwanted header movement during scrolling.
- Implemented translucent background and backdrop blur.

### Theme Functionality

- Implemented theme switching using Vanilla JavaScript.
- Used the root HTML data-theme attribute to represent
  the active theme.
- Implemented preference persistence using localStorage.
- Separated theme initialisation from interaction logic.
- Implemented early theme restoration to minimise
  flashing of the incorrect theme.
- Implemented dynamic accessible button labels.

### Testing and Verification

- Verified switching between light and dark themes.
- Verified dark-theme persistence after refresh in Firefox.
- Verified theme persistence across newly opened Firefox tabs.
- Observed seamless dark-theme restoration in Firefox.
- Observed light mode on opening the website in Chrome.
- Completed accessible label and keyboard interaction tests.

### Version Control

- Created the feature/portfolio-v6-1 branch.
- Reviewed working directory changes.
- Performed whitespace validation.
- Used interactive partial staging to separate
  theme-related changes from hero layout changes.
- Reconciled previous sprint documentation.

## Technical Concepts Reviewed

- Primitive and semantic design tokens
- CSS attribute selectors
- HTML parsing and DOM construction
- DOM object references
- JavaScript event listeners
- JavaScript function declarations and hoisting
- Script loading and execution using defer
- Browser localStorage
- Separation of concerns
- State management
- Data persistence
- Accessibility attributes
- DRY principle
- Git partial staging

## Challenges and Resolutions

### Sticky navigation movement

An existing top margin on the page wrapper caused
the navigation to shift vertically during scrolling.

Resolution: Removed the unnecessary top margin.

### Theme preference loss

Refreshing the page initially discarded changes
made to the DOM.

Resolution: Implemented localStorage persistence.

### Potential theme flashing

Deferred theme restoration could allow the default
theme to appear before the saved theme was applied.

Resolution: Introduced an early theme initialisation
script before the stylesheets.

### Inaccurate accessible button labels

The theme toggle's accessible label did not
reflect its next action.

Resolution: Created a reusable function to
synchronise the label with the active theme.

## Outcome

The Version 6 desktop navigation and persistent
theme-switching feature are implemented.

Additional cross-browser and edge-case testing
remains outstanding.

## Git Record

- Branch: feature/portfolio-v6-1
- Commit: 9d898e2
- Message: feat: redesign navigation and implement persistent theme switching
- Files changed: 9
- Insertions: 391
- Deletions: 41
- Staged whitespace validation: Passed
- Remote publication: Successful
- Remote branch tracking: Established

## Next Steps

- Complete the Version 6 hero section.
- Implement remaining website sections.
- Implement responsive navigation and layouts.
- Implement the animated navigation indicator.
- Complete cross-browser testing.
- Replace temporary portrait.
- Verify resume download.
- Conduct final accessibility and performance reviews.

## Post-Launch Learning Backlog

- Dedicated Git and GitHub practical training.
- Review Flexbox and CSS Grid concepts.
- Review advanced CSS positioning and animations.

## Time Recording Limitations

Development occurred across multiple sessions.
Reliable start, finish and interruption timestamps
were not consistently recorded.

No estimated working hours have been invented.
This sprint is excluded from cumulative measured
working time.