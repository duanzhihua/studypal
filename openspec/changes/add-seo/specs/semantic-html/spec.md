## ADDED Requirements

### Requirement: Main content wrapped in semantic main element

The system SHALL wrap the primary page content in a semantic `<main>` HTML element instead of a generic `<div>`.

#### Scenario: Main element renders in document
- **GIVEN** the website is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<main>` element is present in the document
- **AND** the main element contains the primary page content (Hero, Projects, About sections)
- **AND** the main element has an appropriate id for navigation (e.g., `id="main-content"`)

#### Scenario: Main element excludes navigation and footer
- **GIVEN** the page structure is examined
- **WHEN** the semantic structure is analyzed
- **THEN** the `<main>` element does not include navigation elements
- **AND** the `<main>` element does not include footer elements
- **AND** only primary content sections are within the main element

#### Scenario: Main element supports accessibility
- **GIVEN** the main element is configured
- **WHEN** a screen reader user navigates the page
- **THEN** the screen reader announces the main landmark
- **AND** the user can skip directly to main content
- **AND** navigation to main content is streamlined

### Requirement: Navigation wrapped in semantic nav element

The system SHALL wrap the site navigation in a semantic `<nav>` HTML element.

#### Scenario: Nav element wraps navigation links
- **GIVEN** the navigation component is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<nav>` element wraps the navigation links
- **AND** the nav element replaces any generic `<div>` wrapper
- **AND** the nav element has an appropriate aria-label for accessibility

#### Scenario: Nav element identifies navigation landmark
- **GIVEN** the nav element is configured
- **WHEN** a screen reader user navigates the page
- **THEN** the screen reader announces the navigation landmark
- **AND** the user can skip directly to navigation
- **AND** the navigation region is clearly identified

### Requirement: Content sections wrapped in semantic section elements

The system SHALL wrap major content sections in semantic `<section>` HTML elements.

#### Scenario: Hero section uses section element
- **GIVEN** the Hero component is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<section>` element wraps the Hero content
- **AND** the section element has an id attribute for navigation targeting
- **AND** the section element may include an appropriate aria-label

#### Scenario: Projects section uses section element
- **GIVEN** the Projects component is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<section>` element wraps the Projects content
- **AND** the section element has an id attribute for navigation targeting
- **AND** the section element may include an appropriate aria-label

#### Scenario: About section uses section element
- **GIVEN** the About component is rendered (if implemented)
- **WHEN** the HTML structure is examined
- **THEN** a `<section>` element wraps the About content
- **AND** the section element has an id attribute for navigation targeting
- **AND** the section element may include an appropriate aria-label

### Requirement: Footer wrapped in semantic footer element

The system SHALL wrap the page footer in a semantic `<footer>` HTML element.

#### Scenario: Footer element wraps footer content
- **GIVEN** the footer component is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<footer>` element wraps the footer content
- **AND** the footer element replaces any generic `<div>` wrapper
- **AND** the footer element contains copyright information, links, or other footer content

#### Scenario: Footer element identifies content landmark
- **GIVEN** the footer element is configured
- **WHEN** a screen reader user navigates the page
- **THEN** the screen reader announces the contentinfo landmark (for footer)
- **AND** the user can skip directly to footer content
- **AND** the footer region is clearly identified

### Requirement: Header wrapped in semantic header element

The system SHALL wrap the page header in a semantic `<header>` HTML element.

#### Scenario: Header element wraps header content
- **GIVEN** the header component is rendered
- **WHEN** the HTML structure is examined
- **THEN** a `<header>` element wraps the header content
- **AND** the header element typically contains the site logo, name, or navigation
- **AND** the header element replaces any generic `<div>` wrapper

#### Scenario: Header element identifies banner landmark
- **GIVEN** the header element is configured
- **WHEN** a screen reader user navigates the page
- **THEN** the screen reader announces the banner landmark (for header)
- **AND** the user can skip directly to header content
- **AND** the header region is clearly identified

### Requirement: Headings use correct hierarchical structure

The system SHALL ensure HTML heading elements (h1-h6) follow a logical hierarchical structure.

#### Scenario: Single h1 element per page
- **GIVEN** the page is rendered
- **WHEN** the heading structure is examined
- **THEN** exactly one `<h1>` element is present on the page
- **AND** the h1 typically contains the site title or main heading
- **AND** no additional h1 elements exist in the document

#### Scenario: Headings follow numerical order
- **GIVEN** the page content is examined
- **WHEN** the heading hierarchy is analyzed
- **THEN** headings follow numerical order (h1 → h2 → h3)
- **AND** no heading levels are skipped (e.g., h1 followed directly by h3)
- **AND** the hierarchy reflects the content structure

#### Scenario: Each section has appropriate heading
- **GIVEN** the page sections are examined
- **WHEN** the heading usage is analyzed
- **THEN** each major section has an appropriate heading (h2 or h3)
- **AND** headings accurately describe the section content
- **AND** headings provide a clear content outline

### Requirement: Images include alt text for accessibility

The system SHALL ensure all img elements include appropriate alt text for accessibility and SEO.

#### Scenario: Decorative images have empty alt text
- **GIVEN** an image serves a purely decorative purpose
- **WHEN** the img element is examined
- **THEN** the alt attribute is present with an empty value (alt="")
- **AND** screen readers skip the decorative image
- **AND** no unnecessary information is announced

#### Scenario: Content images have descriptive alt text
- **GIVEN** an image conveys meaningful content
- **WHEN** the img element is examined
- **THEN** the alt attribute contains a descriptive text alternative
- **AND** the alt text accurately describes the image content
- **AND** screen reader users receive equivalent information

#### Scenario: Hero photo has descriptive alt text
- **GIVEN** the site owner's photo is displayed in the Hero or About section
- **WHEN** the img element is examined
- **THEN** the alt attribute contains the site owner's name or "photo of [name]"
- **AND** the alt text identifies the person in the photo
- **AND** the alt text supports search engine image indexing

### Requirement: Links include descriptive anchor text

The system SHALL ensure all links include descriptive anchor text for accessibility and SEO.

#### Scenario: Navigation links have descriptive text
- **GIVEN** the navigation links are examined
- **WHEN** the anchor text is analyzed
- **THEN** each link contains descriptive text (e.g., "首页", "项目", "关于")
- **AND** no links use generic text like "click here" or "read more"
- **AND** the anchor text accurately describes the link destination

#### Scenario: External links indicate external destination
- **GIVEN** an external link is present on the page
- **WHEN** the link attributes are examined
- **THEN** the link may include an external icon or indicator
- **AND** the link behavior is consistent with user expectations for external links

### Requirement: Semantic HTML does not affect styling or layout

The system SHALL ensure semantic HTML changes do not affect existing styling or layout.

#### Scenario: Styling remains consistent after semantic changes
- **GIVEN** semantic HTML elements replace generic div elements
- **WHEN** the page is rendered
- **THEN** all existing CSS classes and styles continue to apply
- **AND** no layout shifts or visual regressions occur
- **AND** the page appearance matches the pre-change state

#### Scenario: JavaScript functionality remains intact
- **GIVEN** semantic HTML elements replace generic div elements
- **WHEN** interactive elements are tested
- **THEN** all JavaScript event handlers continue to function
- **AND** smooth scrolling, navigation highlighting, and other features work correctly
- **AND** no JavaScript errors occur due to HTML structure changes
