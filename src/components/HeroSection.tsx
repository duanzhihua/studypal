import { ThemeToggle } from './ThemeToggle'
import { StarfieldBackground } from './StarfieldBackground'
import { HeroContent } from './HeroContent'

export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-[#0f0f1a] dark:to-[#1a1a2e] transition-colors duration-300" />

      {/* Starfield particles */}
      <StarfieldBackground />

      {/* Hero content */}
      <HeroContent />

      {/* Theme toggle button */}
      <ThemeToggle />
    </section>
  )
}
