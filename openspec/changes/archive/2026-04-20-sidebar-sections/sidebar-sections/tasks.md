## 1. Setup & Dependencies

- [x] 1.1 Install `react-router-dom` dependency
- [x] 1.2 Create new directory structure: `src/pages/`, `src/data/`, `src/components/layout/`
- [x] 1.3 Verify React 19 compatibility with react-router-dom v7

**Phase 1 Verification**: Run `npm install react-router-dom` and verify package appears in package.json

## 2. Router Configuration

- [x] 2.1 Create `src/pages/` directory with page stub files
- [x] 2.2 Update `App.tsx` to configure BrowserRouter and define routes
- [x] 2.3 Update `Sidebar.tsx` to use `Link` components for navigation
- [x] 2.4 Test all navigation links work correctly

**Phase 2 Verification**: Click each sidebar item and verify URL changes without page reload

## 3. Mock Data Setup

- [x] 3.1 Create `src/data/mockData.ts` with TypeScript interfaces
- [x] 3.2 Define Course interface and mock courses data (6-8 items)
- [x] 3.3 Define Note interface and mock notes data (10-12 items)
- [x] 3.4 Define Statistics interface and mock statistics data
- [x] 3.5 Define Settings interface and mock settings data

**Phase 3 Verification**: Import mockData.ts in console and verify all data structures are correct

## 4. Courses Page Implementation

- [x] 4.1 Create `src/pages/CoursesPage.tsx` component with basic layout
- [x] 4.2 Create `src/components/courses/CourseCard.tsx` component
- [x] 4.3 Create `src/components/courses/CourseFilters.tsx` component
- [x] 4.4 Implement course list rendering with mock data
- [x] 4.5 Implement category filter functionality
- [x] 4.6 Add progress bar display to course cards
- [x] 4.7 Implement empty state for filtered results

**Phase 4 Verification**: Navigate to /courses, verify all courses display, filters work, progress bars show

## 5. Notes Page Implementation

- [x] 5.1 Create `src/pages/NotesPage.tsx` component with basic layout
- [x] 5.2 Create `src/components/notes/NoteCard.tsx` component
- [x] 5.3 Create `src/components/notes/NoteCategories.tsx` component
- [x] 5.4 Implement notes list rendering with mock data
- [x] 5.5 Implement category filter functionality
- [x] 5.6 Add tag display to note cards
- [x] 5.7 Implement empty state for notes

**Phase 5 Verification**: Navigate to /notes, verify all notes display, categories filter works, tags show

## 6. Statistics Page Implementation

- [x] 6.1 Create `src/pages/StatisticsPage.tsx` component with basic layout
- [x] 6.2 Create `src/components/statistics/StatCard.tsx` component
- [x] 6.3 Install and configure chart library (Recharts or similar)
- [x] 6.4 Create `src/components/statistics/TrendChart.tsx` component
- [x] 6.5 Implement statistics overview cards (study days, hours, goals)
- [x] 6.6 Implement weekly trend chart with mock data
- [x] 6.7 Implement goal completion visualization
- [x] 6.8 Implement category breakdown chart

**Phase 6 Verification**: Navigate to /statistics, verify all stats display, charts render with mock data

## 7. Settings Page Implementation

- [x] 7.1 Create `src/pages/SettingsPage.tsx` component with sectioned layout
- [x] 7.2 Create `src/components/settings/ProfileSection.tsx` component
- [x] 7.3 Create `src/components/settings/PreferencesSection.tsx` component
- [x] 7.4 Create `src/components/settings/AccountSection.tsx` component
- [x] 7.5 Implement profile display with mock user data
- [x] 7.6 Implement inline profile name editing (mock save)
- [x] 7.7 Implement theme toggle (reuse existing ThemeToggle)
- [x] 7.8 Implement language selector dropdown
- [x] 7.9 Add notification toggle with "not implemented" notice
- [x] 7.10 Add "Reset to Defaults" button with confirmation

**Phase 7 Verification**: Navigate to /settings, verify all sections display, edits work visually

## 8. Responsive Design & Dark Mode

- [x] 8.1 Test all pages on mobile viewport (375px width)
- [x] 8.2 Test all pages on tablet viewport (768px width)
- [x] 8.3 Test all pages on desktop viewport (1024px+ width)
- [x] 8.4 Verify dark mode works on all new pages
- [x] 8.5 Fix any layout issues found during testing

**Phase 8 Verification**: Resize browser window across breakpoints, verify layouts adapt correctly

## 9. Navigation Integration

- [x] 9.1 Update Sidebar to highlight active route
- [x] 9.2 Add breadcrumb navigation (optional, if time permits)
- [x] 9.3 Add back navigation functionality within pages
- [x] 9.4 Test all navigation paths work correctly

**Phase 9 Verification**: Click through all navigation paths, verify no broken links

## 10. Error States & Edge Cases

- [x] 10.1 Test empty states for each page
- [x] 10.2 Add loading states for future API integration
- [x] 10.3 Add error boundaries for page components
- [x] 10.4 Handle missing mock data gracefully

**Phase 10 Verification**: Verify empty states display helpful messages, no console errors

## 11. Final Testing & Polish

- [x] 11.1 Manual testing of all user flows from specs
- [x] 11.2 Verify all scenarios from specs work correctly
- [x] 11.3 Check accessibility (keyboard navigation, screen readers)
- [x] 11.4 Performance check (lazy loading for page components)
- [x] 11.5 Fix any remaining bugs or UI issues

**Phase 11 Verification**: Complete walkthrough of all features, verify spec requirements met

## 12. Documentation & Cleanup

- [x] 12.1 Add comments to complex components
- [x] 12.2 Clean up unused imports and variables
- [x] 12.3 Run TypeScript compiler and fix any type errors
- [x] 12.4 Run linter and fix any style issues
- [x] 12.5 Verify build completes successfully

**Phase 12 Verification**: `npm run build` completes without errors, no TypeScript errors
