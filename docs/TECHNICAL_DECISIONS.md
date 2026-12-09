# Technical Decision Records

## TDR-001 — Technology Stack

- Status: Accepted
- Date: December 8, 2026

### Decision

Use HTML5, CSS3 and vanilla JavaScript without a frontend
framework.

### Rationale

- Strengthen foundational web development skills.
- Avoid unnecessary framework dependencies.
- Maintain direct control over website behaviour and styling.
- Match the requirements of a relatively lightweight portfolio.

### Trade-off

Reusable components and interactive behaviour must be
implemented manually.

---

## TDR-002 — CSS Architecture

- Status: Accepted
- Date: December 8, 2026

### Decision

Separate global CSS from component-specific stylesheets.

### Rationale

- Improve maintainability.
- Separate shared design rules from component styling.
- Reduce unnecessary duplication.
- Establish a scalable project structure.

---

## TDR-003 — CSS Design Tokens

- Status: Accepted
- Date: December 8, 2026

### Decision

Use CSS custom properties for reusable design values.

### Rationale

- Maintain consistent typography, colours and spacing.
- Centralise design values.
- Simplify future design modifications.

---

## TDR-004 — Desktop Header Layout

- Status: Accepted
- Date: December 9, 2026

### Decision

Use Flexbox to organise the header into three sections.

### Rationale

- Support horizontal alignment.
- Simplify vertical centring.
- Maintain separation between branding, navigation and actions.

### Limitation

Additional responsive rules are required for smaller screens.

---

## TDR-005 — Typographic Logo

- Status: Accepted
- Date: December 9, 2026

### Decision

Implement the ED logo using HTML and CSS instead of an image.

### Rationale

- Maintain sharp typography across screen resolutions.
- Reduce dependency on image assets.
- Allow direct styling through CSS design tokens.

---

## TDR-006 — Inline SVG Icon

- Status: Accepted
- Date: December 9, 2026

### Decision

Use an inline SVG for the résumé download icon.

### Rationale

An externally embedded SVG did not inherit the text colour
of its parent link as intended.

Inline SVG with stroke="currentColor" allows the icon to
follow the link's colour during hover interactions.

### Consideration

Preserve the applicable third-party licence information.

---

## TDR-007 — Reusable Content Container

- Status: Accepted
- Date: December 9, 2026

### Decision

Introduce a reusable container with a maximum width of 75rem,
horizontal padding and automatic horizontal margins.

### Rationale

- Prevent excessive content expansion on large screens.
- Maintain consistent alignment across sections.
- Allow full-width section backgrounds.
- Separate reusable layout constraints from component styling.

---

## TDR-008 — Version Control Convention

- Status: Accepted
- Date: December 9, 2026

### Decision

Use descriptive Conventional Commits for development milestones.

### Rationale

- Improve repository history readability.
- Communicate the purpose of each change.
- Support structured development documentation.

### First Implementation Commit

233110d

feat: establish global design system and implement desktop header
