import { useEffect, useRef } from 'react'
import { useTheme } from '../hooks/useTheme'

interface Particle {
  x: number
  y: number
  size: number
  opacity: number
  speedX: number
  speedY: number
  depth: number // 0=far, 1=medium, 2=near
  twinkleSpeed: number
  twinklePhase: number
}

interface StarfieldBackgroundProps {
  className?: string
}

const PARTICLE_COUNT_DESKTOP = 150
const PARTICLE_COUNT_MOBILE = 80
const MOBILE_BREAKPOINT = 768

// Theme-specific particle colors
const COLORS = {
  dark: [
    'rgba(165, 180, 252, ', // indigo-300
    'rgba(224, 231, 255, ', // indigo-100
  ],
  light: [
    'rgba(79, 70, 229, ',   // indigo-600
    'rgba(99, 102, 241, ',  // indigo-500
  ],
}

export function StarfieldBackground({ className = '' }: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number | undefined>(undefined)
  const { theme } = useTheme()

  // Initialize particles
  const initParticles = (width: number, height: number, count: number): void => {
    const particles: Particle[] = []

    for (let i = 0; i < count; i++) {
      const depth = Math.floor(Math.random() * 3) // 0, 1, or 2

      // Deeper particles are smaller, slower, and more transparent
      const sizeMultiplier = 0.5 + depth * 0.5
      const speedMultiplier = 0.3 + depth * 0.4
      const opacityMultiplier = 0.4 + depth * 0.3

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: (1 + Math.random() * 3) * sizeMultiplier,
        opacity: (0.3 + Math.random() * 0.7) * opacityMultiplier,
        speedX: (Math.random() - 0.5) * 0.4 * speedMultiplier,
        speedY: (Math.random() - 0.5) * 0.4 * speedMultiplier,
        depth,
        twinkleSpeed: 0.01 + Math.random() * 0.03,
        twinklePhase: Math.random() * Math.PI * 2,
      })
    }

    particlesRef.current = particles
  }

  // Animation loop
  const animate = (ctx: CanvasRenderingContext2D, width: number, height: number): void => {
    ctx.clearRect(0, 0, width, height)

    const particles = particlesRef.current
    const colors = COLORS[theme]

    particles.forEach((particle, index) => {
      // Update position
      particle.x += particle.speedX
      particle.y += particle.speedY

      // Wrap around edges
      if (particle.x < 0) particle.x = width
      if (particle.x > width) particle.x = 0
      if (particle.y < 0) particle.y = height
      if (particle.y > height) particle.y = 0

      // Update twinkle
      particle.twinklePhase += particle.twinkleSpeed

      // Calculate current opacity with twinkle
      const twinkleOpacity = particle.opacity * (0.7 + Math.sin(particle.twinklePhase) * 0.3)

      // Draw particle
      const colorIndex = index % 2
      ctx.fillStyle = colors[colorIndex] + twinkleOpacity.toFixed(2) + ')'
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
      ctx.fill()
    })

    animationRef.current = requestAnimationFrame(() => animate(ctx, width, height))
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1
    const width = window.innerWidth
    const height = window.innerHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    // Determine particle count based on screen size
    const isMobile = width <= MOBILE_BREAKPOINT
    const particleCount = prefersReducedMotion ? 20 : (isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP)

    // Initialize particles
    initParticles(width, height, particleCount)

    // Start animation (skip if reduced motion)
    if (!prefersReducedMotion) {
      animate(ctx, width, height)
    } else {
      // Draw static particles for reduced motion
      const particles = particlesRef.current
      const colors = COLORS[theme]
      particles.forEach((particle, index) => {
        const colorIndex = index % 2
        ctx.fillStyle = colors[colorIndex] + particle.opacity.toFixed(2) + ')'
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    // Handle window resize
    const handleResize = (): void => {
      const width = window.innerWidth
      const height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.scale(dpr, dpr)

      const isNowMobile = width <= MOBILE_BREAKPOINT
      const newCount = prefersReducedMotion ? 20 : (isNowMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP)

      initParticles(width, height, newCount)

      if (!prefersReducedMotion) {
        animate(ctx, width, height)
      }
    }

    // Handle page visibility (pause when hidden)
    const handleVisibilityChange = (): void => {
      if (document.hidden && animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      } else if (!document.hidden && !prefersReducedMotion) {
        const width = window.innerWidth
        const height = window.innerHeight
        animate(ctx, width, height)
      }
    }

    window.addEventListener('resize', handleResize)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none ${className}`}
      aria-hidden="true"
    />
  )
}
