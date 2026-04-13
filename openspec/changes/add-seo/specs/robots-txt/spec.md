## ADDED Requirements

### Requirement: Robots.txt file exists in public directory

The system SHALL provide a robots.txt file in the public directory to control search engine crawler behavior.

#### Scenario: Robots.txt file accessible at root path
- **GIVEN** the website is deployed
- **WHEN** a search engine crawler requests `https://username.github.io/my-website/robots.txt`
- **THEN** the robots.txt file is returned
- **AND** the file is served from the `/public/robots.txt` path in the project
- **AND** the file has appropriate MIME type (text/plain)

#### Scenario: Robots.txt file exists in build output
- **GIVEN** the production build is generated
- **WHEN** the developer examines the dist/ directory
- **THEN** the robots.txt file is present at the root level
- **AND** the file content matches the source in `/public/robots.txt`

### Requirement: Robots.txt allows all search engine crawlers

The system SHALL configure robots.txt to allow all major search engine crawlers to index the site.

#### Scenario: User-agent wildcard allows all crawlers
- **GIVEN** the robots.txt file is configured
- **WHEN** the file content is examined
- **THEN** a `User-agent: *` directive is present
- **AND** the wildcard applies to all search engine crawlers
- **AND** no specific crawlers are blocked

#### Scenario: Allow directive permits root indexing
- **GIVEN** the robots.txt file is configured
- **WHEN** the file content is examined
- **THEN** an `Allow: /` directive is present
- **AND** the directive permits crawling of all paths starting from root
- **AND** all site content can be indexed by search engines

#### Scenario: No disallow directives block content
- **GIVEN** the robots.txt file is configured
- **WHEN** the file content is examined
- **THEN** no `Disallow` directives are present
- **AND** search engines can access all public paths
- **AND** no content is hidden from crawlers

### Requirement: Robots.txt includes sitemap reference

The system SHALL include a sitemap reference in robots.txt for search engines to discover the sitemap.

#### Scenario: Sitemap directive present
- **GIVEN** the robots.txt file is configured
- **WHEN** the file content is examined
- **THEN** a `Sitemap` directive is present
- **AND** the directive points to the full URL of the sitemap.xml file
- **AND** the URL includes the GitHub Pages base path (e.g., `https://username.github.io/my-website/sitemap.xml`)

#### Scenario: Sitemap URL is absolute
- **GIVEN** the sitemap directive is present
- **WHEN** search engines read the robots.txt file
- **THEN** the sitemap URL is an absolute URL (not relative)
- **AND** the URL uses HTTPS protocol
- **AND** the URL is valid and accessible

#### Scenario: Sitemap reference is optional behavior
- **GIVEN** the sitemap directive references a non-existent sitemap
- **WHEN** search engines read the robots.txt file
- **THEN** crawlers ignore the missing sitemap without errors
- **AND** the site remains indexable without a sitemap
- **AND** no crawler warnings are generated for missing sitemap

### Requirement: Robots.txt uses valid syntax

The system SHALL ensure robots.txt follows the standard robots.txt protocol specification.

#### Scenario: Robots.txt passes validation
- **GIVEN** the robots.txt file is configured
- **WHEN** the file is validated using robots.txt validation tools
- **THEN** the file passes syntax validation
- **AND** no syntax errors are reported
- **AND** all directives are recognized by the validator

#### Scenario: Line breaks follow standard format
- **GIVEN** the robots.txt file is configured
- **WHEN** the file content is examined
- **THEN** each directive is on a separate line
- **AND** the format follows `directive: value` pattern
- **AND** no invalid characters or encoding issues exist

#### Scenario: File encoding is UTF-8 or ASCII
- **GIVEN** the robots.txt file is configured
- **WHEN** the file encoding is examined
- **THEN** the file uses UTF-8 or ASCII encoding
- **AND** search engine crawlers can correctly parse the file
- **AND** no encoding-related parsing errors occur

### Requirement: Robots.txt supports GitHub Pages deployment

The system SHALL ensure robots.txt is compatible with GitHub Pages static site hosting.

#### Scenario: File placed in public directory for Vite
- **GIVEN** the project uses Vite build system
- **WHEN** the developer places robots.txt in `/public/` directory
- **THEN** Vite copies the file to the build output root
- **AND** the file is accessible at `https://username.github.io/my-website/robots.txt`

#### Scenario: Base path does not affect robots.txt location
- **GIVEN** the GitHub Pages site uses a base path (/my-website/)
- **WHEN** robots.txt is requested
- **THEN** the file is accessible at the repository root, not at the base path
- **AND** GitHub Pages serves robots.txt from the repository root
- **AND** no base path prefix is required for robots.txt access

### Requirement: Robots.txt prevents indexing of development environments

The system SHALL configure robots.txt to prevent indexing of non-production environments when deployed.

#### Scenario: Development robots.txt blocks crawlers
- **GIVEN** the site is deployed to a development or preview environment
- **WHEN** the robots.txt file is configured for development
- **THEN** a `Disallow: /` directive is present
- **AND** all search engine crawlers are blocked from indexing
- **AND** the development environment does not appear in search results

#### Scenario: Production robots.txt allows crawlers
- **GIVEN** the site is deployed to production
- **WHEN** the robots.txt file is configured for production
- **THEN** an `Allow: /` directive is present
- **AND** search engine crawlers can index the production site
- **AND** the production site appears in search results

#### Scenario: Environment-specific configuration is conditional
- **GIVEN** the project supports multiple deployment environments
- **WHEN** the build process runs
- **THEN** the appropriate robots.txt is used based on environment
- **AND** development builds use restrictive robots.txt
- **AND** production builds use permissive robots.txt
