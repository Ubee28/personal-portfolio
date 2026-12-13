# PPB — Sprint 003

## Sprint Information

- Date: Wednesday, December 9, 2026
- Objective: Complete the desktop header, establish project
  documentation and begin hero section implementation.
- Start time: 11:33:36 AM WAT
- Scheduled finish: 3:00 PM WAT
- Planned duration: 3h 26m 24s
- Feature development closed: 2:53:11 PM WAT
- Recorded session at closure checkpoint: 3h 19m 35s
- Reported breaks: Approximately 29m 54s
- Estimated working time at checkpoint: 2h 49m 41s

## Activity Log

| Time (WAT) | Activity |
|---|---|
| 11:33–11:43 | Sprint planning and icon research |
| 11:43–11:58 | SVG integration and résumé component styling |
| 11:58–12:10 | Résumé hover state implementation |
| 12:10–12:39 | Break |
| 12:39–12:50 | SVG colour inheritance debugging and resolution |
| 12:50–13:00 | Keyboard focus implementation and debugging |
| 13:00–13:11 | Large-screen layout analysis and container design |
| 13:11–13:25 | Header restructuring and HTML review |
| 13:25–13:30 | Reusable container CSS implementation |
| 13:30–13:36 | Header Flexbox restructuring |
| 13:36–13:43 | Horizontal alignment refinement |
| 13:43–13:50 | Final desktop header styling |
| 13:50–14:02 | Desktop acceptance testing |
| 14:02–14:07 | Git inspection and asset review |
| 14:07–14:11 | Repository cleanup |
| 14:11–14:14 | Licence documentation and Git staging |
| 14:14–14:18 | First implementation commit |
| 14:18–14:19 | Successful GitHub push |
| 14:19–14:24 | Documentation architecture setup |
| 14:24–14:36 | Historical sprint documentation |
| 14:36–14:38 | Foundational project documentation |
| 14:38–14:53 | Hero section analysis and semantic HTML |

Activity intervals are approximate and based on recorded
conversation checkpoints. Working time includes planning,
learning, debugging, testing and documentation.

## Achievements

- Expanded the global design system to 47 design tokens.
- Implemented the reusable maximum-width container.
- Completed the desktop navigation header.
- Implemented the résumé download icon using inline SVG.
- Implemented hover and keyboard focus states.
- Improved horizontal alignment on large screens.
- Completed reported desktop acceptance tests.
- Established Git ignore rules and third-party licence records.
- Created and pushed the first implementation commit.
- Established the project documentation architecture.
- Documented previous sprints and technical decisions.
- Implemented the initial semantic hero section structure.

## Technical Challenges and Resolutions

### SVG Colour Inheritance

Problem:
The externally embedded SVG did not inherit the link's
hover colour.

Resolution:
Used inline SVG with stroke="currentColor".

### Excessive Header Expansion

Problem:
Header elements were excessively spread across large screens.

Resolution:
Introduced a reusable maximum-width container and transferred
the navigation Flexbox layout to the inner container.

### Keyboard Focus Styling

Problem:
Using a border for the focus indicator affected the component's
appearance and could affect its dimensions.

Resolution:
Used outline and outline-offset with :focus-visible.

### Semantic HTML Architecture

Problem:
The initial hero implementation used the main element
as the hero section itself.

Resolution:
Introduced a dedicated hero section inside the main element.

## Version Control

- Branch: main
- Implementation commit: 233110d
- Files changed: 5
- Lines inserted: 331
- Remote push: Successful
- Working tree after implementation push: Clean

Commit message:

feat: establish global design system and implement desktop header

## Outstanding Requirements

- Mobile and tablet header responsiveness.
- Hero section content and styling.
- Internal navigation destination sections.
- Résumé PDF download verification.
- Final documentation and hero structure commit.

## Deferred Learning Backlog

- Flex-grow, flex-shrink and flex-basis.
- Flex shorthand.
- Inline-flex versus flex.
- HTML whitespace collapsing.
- SVG structure, stroke and fill.
- CSS currentColor.
- Conventional Commits.
- Git staging internals.

## Retrospective

The sprint achieved its primary desktop header objective
and established a documented development workflow.

The hero section was started but not fully implemented.
Remaining sprint time was reserved for documentation and
version control rather than extending feature development
beyond the scheduled finish.

## Next Sprint

- Populate the hero text content.
- Implement the hero visual content.
- Develop hero-specific CSS.
- Test desktop hero layout.
- Implement header and hero responsiveness.
- Update documentation and commit completed work.

## Final Closure Record

- Actual finish: 2:58:51 PM WAT
- Total elapsed duration: 3h 25m 15s
- Reported breaks: Approximately 29m 54s
- Estimated working time: 2h 55m 21s
- Finished 1m 9s ahead of schedule.
- Final commit: e28a1ad
- Remote push: Successful
- Working tree: Clean

Final activity:
14:53:11–14:58:51 — Sprint documentation,
time log update, Git commit and remote push.