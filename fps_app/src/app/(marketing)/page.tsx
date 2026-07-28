"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { Cpu, Gamepad2, TrendingUp, Search, Shield, BarChart3, ArrowRight, Sparkles } from "lucide-react"

const features = [
  {
    icon: Cpu,
    title: "Hardware Detection",
    desc: "Automatically detect your PC specs — CPU, GPU, RAM, and storage — with our companion detection tool.",
    accent: "text-hardware-cpu",
  },
  {
    icon: Gamepad2,
    title: "FPS Predictions",
    desc: "See expected FPS for any game across thousands of titles at every resolution and quality setting.",
    accent: "text-hardware-gpu",
  },
  {
    icon: TrendingUp,
    title: "AI Upgrade Advisor",
    desc: "Get personalized upgrade recommendations within your budget using local market pricing data.",
    accent: "text-hardware-vram",
  },
  {
    icon: BarChart3,
    title: "Bottleneck Analysis",
    desc: "Identify which component is holding your gaming performance back with detailed breakdowns.",
    accent: "text-primary-container",
  },
  {
    icon: Search,
    title: "Price Comparison",
    desc: "Compare hardware prices across multiple stores and regions to find the best deals.",
    accent: "text-secondary-container",
  },
  {
    icon: Shield,
    title: "Privacy First",
    desc: "Your hardware data stays private. No personal information is shared without your consent.",
    accent: "text-tertiary-container",
  },
]

const stats = [
  { label: "Games in Database", raw: 50000, display: "50,000+" },
  { label: "Hardware Profiles", raw: 10000, display: "10,000+" },
  { label: "FPS Predictions", raw: 1000000, display: "1M+" },
  { label: "Supported Regions", raw: 130, display: "130+" },
]

const steps = [
  {
    step: "01",
    title: "Detect Your Hardware",
    desc: "Run our detection tool or manually enter your PC specs in seconds.",
  },
  {
    step: "02",
    title: "Browse Any Game",
    desc: "Search from thousands of games and see how your PC will perform.",
  },
  {
    step: "03",
    title: "Get AI Insights",
    desc: "Receive tailored upgrade recommendations with real local pricing.",
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null!)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(el)
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
}) {
  const { ref, inView } = useInView()

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

function CountUp({ target, display }: { target: number; display: string }) {
  const { ref, inView } = useInView()
  const [count, setCount] = useState(target < 1000 ? 0 : target)

  useEffect(() => {
    if (!inView || target < 1000) return
    let current = 0
    const duration = 1200
    const steps = 30
    const increment = Math.max(1, Math.floor(target / steps))
    const interval = duration / steps
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(current)
      }
    }, interval)
    return () => clearInterval(timer)
  }, [inView, target])

  if (target >= 1000) {
    return <span ref={ref}>{count.toLocaleString()}+</span>
  }
  return <span ref={ref}>{display}</span>
}

export default function LandingPage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 229, 255, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 229, 255, 0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              animation: "grid-shift 20s linear infinite",
            }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary-container/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 rounded-full border border-primary-container/20 animate-[radar-ping_3s_ease-out_infinite]" />
            <div className="w-32 h-32 rounded-full border border-primary-container/10 absolute inset-0 animate-[radar-ping-delayed_3s_ease-out_1.5s_infinite]" />
          </div>
        </div>

        <div className="container-kinetic flex flex-col items-center px-4 pt-24 pb-20 md:pt-32 md:pb-28 text-center relative">
          <div
            className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container/80 backdrop-blur-sm px-4 py-1.5 text-sm text-on-surface-variant mb-8"
            style={{
              opacity: 0,
              animation: "fade-in 0.6s ease-out 0.2s forwards",
            }}
          >
            <Sparkles className="size-3.5 text-primary-container" />
            AI-Powered Performance Analysis
          </div>

          <h1
            className="max-w-4xl text-display-lg"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              animation: "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.4s forwards",
            }}
          >
            Know Your PC&apos;s Gaming{" "}
            <span
              className="text-primary-container relative inline-block"
              style={{
                animation: "text-glow 3s ease-in-out 1.2s infinite",
              }}
            >
              Performance
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-container/60 rounded-full scale-x-0 origin-left"
                style={{
                  animation: "scale-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) 1s forwards",
                }}
              />
            </span>
          </h1>

          <p
            className="mt-6 max-w-2xl text-body-lg text-on-surface-variant"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              animation: "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s forwards",
            }}
          >
            Automatically detect your PC hardware, predict expected FPS across thousands of
            games, analyze bottlenecks, and get AI-powered upgrade recommendations with
            local market pricing.
          </p>

          <div
            className="mt-10 flex flex-col sm:flex-row items-center gap-4"
            style={{
              opacity: 0,
              transform: "translateY(20px)",
              animation: "fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards",
            }}
          >
            <Link
              href="/register"
              className="kinetic-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium group"
            >
              Get Started Free
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/games"
              className="kinetic-btn-secondary inline-flex items-center gap-2 px-7 py-3.5 text-sm"
            >
              Browse Games
            </Link>
          </div>
        </div>
      </section>

      <section className="container-kinetic px-4 pb-20 md:pb-28">
        <AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-outline-variant bg-outline-variant/50">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="bg-surface-container p-6 md:p-8 text-center"
                style={{
                  transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 100}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 100}ms`,
                }}
              >
                <p className="text-data-mono-lg text-primary-container">
                  <CountUp target={stat.raw} display={stat.display} />
                </p>
                <p className="text-label-caps text-on-surface-variant mt-1.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      <section className="container-kinetic px-4 pb-20 md:pb-28">
        <AnimatedSection delay={100}>
          <div className="text-center mb-14">
            <p className="text-label-caps text-primary-container mb-3">YOUR JOURNEY</p>
            <h2 className="text-headline-md">How It Works</h2>
            <p className="mt-2 text-body-lg text-on-surface-variant max-w-lg mx-auto">
              Three simple steps to optimize your gaming experience
            </p>
          </div>
        </AnimatedSection>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          <div className="hidden md:block absolute top-12 left-[calc(16.66%+24px)] right-[calc(16.66%+24px)] h-px bg-gradient-to-r from-primary-container/0 via-primary-container/40 to-primary-container/0" />

          {steps.map((s, i) => (
            <AnimatedSection key={s.step} delay={200 + i * 150}>
              <div className="relative md:px-8">
                <div className="hidden md:flex absolute top-0 left-1/2 -translate-x-1/2 size-6 rounded-full border-2 border-primary-container/40 bg-surface items-center justify-center -translate-y-1/2 z-10">
                  <div className="size-2 rounded-full bg-primary-container" />
                </div>
                <div className="rounded-xl border border-outline-variant bg-surface-container p-6 pt-10 md:pt-14 text-center md:text-left">
                  <p className="text-data-mono-lg text-outline mb-3">{s.step}</p>
                  <h3 className="text-headline-sm mb-2">{s.title}</h3>
                  <p className="text-body-lg text-on-surface-variant">{s.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="container-kinetic px-4 pb-20 md:pb-28">
        <AnimatedSection delay={100}>
          <div className="text-center mb-14">
            <p className="text-label-caps text-primary-container mb-3">FEATURES</p>
            <h2 className="text-headline-md">Everything You Need</h2>
            <p className="mt-2 text-body-lg text-on-surface-variant max-w-lg mx-auto">
              Powerful tools to maximize your gaming performance
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={100 + i * 80}>
              <div className="group rounded-xl border border-outline-variant bg-surface-container p-6 transition-all duration-500 hover:border-primary-container/30 hover:shadow-[0_0_24px_-4px_color-mix(in_srgb,var(--color-primary-container),8%)] hover:-translate-y-0.5">
                <div
                  className={`flex size-11 items-center justify-center rounded-lg bg-surface-container-high mb-4 transition-colors duration-500 group-hover:bg-primary-container/15 ${feature.accent}`}
                >
                  <feature.icon className="size-5 transition-transform duration-500 group-hover:scale-110" />
                </div>
                <h3 className="text-headline-sm mb-2">{feature.title}</h3>
                <p className="text-body-lg text-on-surface-variant leading-relaxed">{feature.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <section className="container-kinetic px-4 pb-24 md:pb-32">
        <AnimatedSection delay={100}>
          <div className="relative rounded-xl border border-outline-variant bg-surface-container p-8 md:p-14 text-center overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary-container/[0.03] blur-3xl" />
            </div>

            <div className="relative">
              <p className="text-label-caps text-primary-container mb-3">GET STARTED</p>
              <h2 className="text-headline-md">Ready to Optimize Your Gaming PC?</h2>
              <p className="mt-3 text-body-lg text-on-surface-variant max-w-xl mx-auto">
                Join thousands of gamers who use FPS to understand and improve their gaming
                performance.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/register"
                  className="kinetic-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium group animate-[glow-pulse_3s_ease-in-out_infinite]"
                >
                  Get Started Free
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/features"
                  className="kinetic-btn-secondary inline-flex items-center gap-2 px-7 py-3.5 text-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  )
}
