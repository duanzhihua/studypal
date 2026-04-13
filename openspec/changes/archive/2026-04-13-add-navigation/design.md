# Navigation Bar Design

## Context

The personal brand website currently has three main sections (Home, Projects, Contact) but lacks a persistent navigation interface. Users must manually scroll to find content, which reduces discoverability and user engagement. The site uses React 19 + Vite 7 + Tailwind CSS v4 with a tech-themed design featuring particle backgrounds and light/dark mode support.

**Current State:**
- Single-page application with scrollable sections
- No persistent navigation component
- Manual scrolling required to access different sections

**Constraints:**
- Must maintain performance (< 2s first load)
- Must support light/dark theme switching
- Must use Tailwind CSS v4 (no external component libraries)
- Must work with GitHub Pages deployment (/my-website/ base path)

**Stakeholders:**
- Site visitors (primary users)
- Site owner (personal brand)

## Goals / Non-Goals

**Goals:**
- Provide fixed top navigation for easy section access
- Implement smooth scrolling transitions with visual polish (blur effect)
- Maintain theme consistency (light/dark mode support)
- Keep performance impact minimal
- Ensure responsive design considerations (future mobile support)

**Non-Goals:**
- Search functionality (explicitly out of scope)
- Multi-level dropdown menus (explicitly out of scope)
- User authentication (explicitly out of scope)
- Mobile hamburger menu (deferred to future change)

## Decisions

### 1. Component Architecture

**Decision:** Create a standalone `Navigation.tsx` component using React hooks (useState for active section tracking)

**Rationale:**
- Single Responsibility Principle: navigation logic isolated from page content
- Reusable: can be easily modified or extended in future changes
- Testable: isolated component is easier to test
- Consistent with existing component pattern in the codebase

**Alternatives Considered:**
- Inline navigation in App.tsx → Rejected: couples navigation with app logic, harder to test
- External navigation library (e.g., react-scroll) → Rejected: adds dependency, overkill for simple smooth scroll

### 2. Smooth Scrolling Implementation

**Decision:** Use native CSS `scroll-behavior: smooth` + JavaScript `scrollIntoView()` for section navigation

**Rationale:**
- Native browser support (no dependencies)
- Better performance than JavaScript-only solutions
- Fallback support for older browsers
- Aligns with "no new npm packages" constraint

**Alternatives Considered:**
- react-scroll library → Rejected: unnecessary dependency for simple use case
- Custom JS animation loop → Rejected: more complex, native solution is sufficient

### 3. Background Blur Effect

**Decision:** Apply `backdrop-blur` utility class from Tailwind CSS v4 during scroll transitions

**Rationale:**
- Tailwind CSS v4 has native backdrop-blur support
- Hardware-accelerated (better performance)
- Consistent with existing design system
- Creates modern, polished aesthetic matching tech theme

**Alternatives Considered:**
- CSS custom filter → Rejected: more verbose, Tailwind utility is sufficient
- No blur effect → Rejected: misses user requirement for visual polish

### 4. Fixed Positioning Strategy

**Decision:** Use `fixed top-0 w-full z-50` Tailwind classes for navbar positioning

**Rationale:**
- Fixed positioning ensures navigation always accessible
- z-index ensures navbar stays above content
- Full width maintains design consistency
- Standard pattern for primary navigation

**Alternatives Considered:**
- Sticky positioning → Rejected: can have jumpy behavior on certain browsers
- Absolute positioning → Rejected: doesn't persist during scroll

### 5. Active Section Indication

**Decision:** Use Intersection Observer API + useState to highlight current section in navigation

**Rationale:**
- Performance: Intersection Observer is optimized for scroll detection
- Native browser API (no dependencies)
- Smooth visual feedback for users
- Can be implemented efficiently with React hooks

**Alternatives Considered:**
- Scroll event listener → Rejected: less performant (fires on every scroll frame)
- No active indication → Rejected: poor UX, users lose context

## Risks / Trade-offs

### Risk 1: Z-index Conflicts with Particle Background
**Risk:** Fixed navbar (z-50) may conflict with existing particle background z-index
**Mitigation:** Review existing z-index values in particle-background spec; ensure navbar has higher z-index without obscuring content inappropriately

### Risk 2: Smooth Scrolling on Older Browsers
**Risk:** CSS `scroll-behavior: smooth` not supported on IE11 and older browsers
**Mitigation:** Graceful degradation - scrolling still works, just without smooth animation. Target audience (tech audience) likely uses modern browsers.

### Risk 3: Section ID Dependencies
**Risk:** Navigation links assume sections have specific IDs (#home, #projects, #contact)
**Mitigation:** Document ID requirements in tasks.md; validate IDs exist before implementation. This is a reasonable coupling for a single-page site.

### Risk 4: Performance Impact from Intersection Observer
**Risk:** Continuous observation of three sections adds minor overhead
**Mitigation:** Use optimized Intersection Observer options (threshold: 0.5 for midpoint detection). Impact is negligible for three sections.

### Trade-off: Fixed Header Content Overlap
**Trade-off:** Fixed header may cover top of section content when scrolling
**Acceptance:** Acceptable for MVP; can add scroll-padding-top in future if user feedback indicates issue

## Migration Plan

### Implementation Steps
1. Add CSS smooth scroll behavior to `index.css`
2. Create `Navigation.tsx` component with links and scroll logic
3. Add section IDs to existing sections if not present
4. Integrate Navigation component into `App.tsx`
5. Add Intersection Observer for active section tracking
6. Apply backdrop-blur effect during transitions

### Rollback Strategy
- Remove Navigation component from App.tsx
- Delete Navigation.tsx file
- Remove smooth-scroll CSS from index.css
- No data migration required (pure UI change)

### Testing Checklist
- [ ] Navigation links scroll to correct sections
- [ ] Smooth scrolling animation works
- [ ] Active section highlights correctly
- [ ] Backdrop blur effect visible during transitions
- [ ] Light/dark theme compatibility
- [ ] No z-index conflicts with particle background

## Open Questions

1. **Logo/Image**: Should the left side use a text name or an image logo?
   - **Decision**: Use text name initially (simpler, faster load). Image can be added in future change.

2. **Section IDs**: What are the exact IDs for Home, Projects, Contact sections?
   - **Action**: Verify during implementation; use sensible defaults (#home, #projects, #contact) if not present.

3. **Blur Timing**: When should blur effect be active?
   - **Decision**: Apply blur when page is scrolled (scrollTop > 0) to indicate "sticky" state. Clear blur at top of page for cleaner look.
