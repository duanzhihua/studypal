/**
 * SEO Configuration
 *
 * Centralized SEO metadata for the personal brand website.
 * Update these values to improve search engine visibility and social sharing.
 *
 * TODO: Customize the following values with your actual information:
 * - SITE_NAME: Your name or brand name
 * - SITE_TITLE: Personal brand positioning (50-60 characters recommended)
 * - SITE_DESCRIPTION: Brief introduction to your background and expertise (150-160 characters recommended)
 * - SITE_KEYWORDS: 3-5 core keywords related to your skills and industry
 * - SITE_URL: Your GitHub Pages URL (update 'username' with your actual username)
 * - SITE_IMAGE: URL to a preview image for social sharing (1200x630px recommended)
 */

// ============================================================================
// Type Definitions
// ============================================================================

export interface SEOConfig {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  siteKeywords: string;
  siteUrl: string;
  ogImage: string;
  twitterCard: 'summary' | 'summary_large_image' | 'app' | 'player';
}

// ============================================================================
// SEO Configuration
// ============================================================================

/**
 * Primary site name/brand
 * Used in: <title>, og:title, twitter:title
 */
export const SITE_NAME = '个人品牌站';

/**
 * Page title format
 * Format: "[Name] - [Positioning]"
 * Recommended length: 50-60 characters
 */
export const SITE_TITLE = '个人品牌站 - 展示专业技能与项目经验';

/**
 * Meta description
 * 1-2 sentences describing your background and expertise
 * Recommended length: 150-160 characters
 */
export const SITE_DESCRIPTION = '欢迎来到我的个人品牌站。这里展示了我的专业技能、项目经验和个人简介。探索我的作品集，了解我的技术栈和创造力。';

/**
 * Meta keywords
 * 3-5 core keywords separated by commas
 * Focus on skills, expertise, and industry
 */
export const SITE_KEYWORDS = '个人品牌, 全栈开发, React, TypeScript, 前端工程师, 项目展示';

/**
 * Canonical URL
 * Full URL of your website (including GitHub Pages base path)
 * Update 'username' with your actual GitHub username
 */
export const SITE_URL = 'https://username.github.io/my-website/';

/**
 * Open Graph image URL
 * Full URL to a preview image for social sharing
 * Recommended size: 1200x630px
 * Format: JPG or PNG
 *
 * TODO: Replace with your actual image URL
 * Example: 'https://username.github.io/my-website/og-image.jpg'
 */
export const OG_IMAGE = 'https://username.github.io/my-website/og-image.jpg';

/**
 * Twitter Card type
 * Options: 'summary', 'summary_large_image', 'app', 'player'
 * 'summary_large_image' provides enhanced visibility
 */
export const TWITTER_CARD: 'summary' | 'summary_large_image' = 'summary_large_image';

// ============================================================================
// Exported Configuration Object
// ============================================================================

export const seoConfig: SEOConfig = {
  siteName: SITE_NAME,
  siteTitle: SITE_TITLE,
  siteDescription: SITE_DESCRIPTION,
  siteKeywords: SITE_KEYWORDS,
  siteUrl: SITE_URL,
  ogImage: OG_IMAGE,
  twitterCard: TWITTER_CARD,
};

// ============================================================================
// Utility Functions
// ============================================================================

/**
 * Get the full page title
 * Combines site name and title for browser tab display
 */
export function getPageTitle(): string {
  return SITE_TITLE;
}

/**
 * Get meta description
 * Returns the site description for meta tags
 */
export function getMetaDescription(): string {
  return SITE_DESCRIPTION;
}

/**
 * Get keywords as a comma-separated string
 * Returns the site keywords for meta keywords tag
 */
export function getKeywords(): string {
  return SITE_KEYWORDS;
}

/**
 * Get canonical URL
 * Returns the full canonical URL for the site
 */
export function getCanonicalUrl(): string {
  return SITE_URL;
}

/**
 * Get Open Graph image URL
 * Returns the full URL to the OG image
 */
export function getOgImageUrl(): string {
  return OG_IMAGE;
}
