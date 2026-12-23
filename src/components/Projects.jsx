import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Github,
  ExternalLink,
  ClipboardCheck,
  Code2,
  MapPin,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Layers,
} from 'lucide-react'
import '../styles/Projects.css'

const projects = [
  {
    title: 'On Duty Request and Approval System',
    description:
      'A cross-platform On Duty (OD) request and approval system with role-based access where students apply for OD, track pending/approved/rejected status, and staff review and approve requests.',
    stack: ['React Native', 'JavaScript', 'Django', 'Python', 'MySQL'],
    Icon: ClipboardCheck,
    image: '/projects/od-system.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: 'https://od-management-system-j2wgofpe2-angapparaj.vercel.app/?v=final',
  },
  {
    title: 'Travel Loop',
    description:
      'Traveloop – a modern travel planning dashboard to track estimated budgets, upcoming trips, and recent trip itineraries like Paris, Tokyo, and Bali with a clean responsive UI.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Django', 'Python', 'MySQL'],
    Icon: MapPin,
    image: '/projects/traveloop.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: 'https://travel-loop-snowy.vercel.app/',
  },
  {
    title: 'Code Quest',
    description:
      'A gamified coding practice dashboard with problems solved, total points, submission tracking, daily streaks, language unlock status, and progress overview.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Django', 'Python', 'MySQL'],
    Icon: Code2,
    image: '/projects/codequest.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: null,
  },
]

export default function Projects() {
  const sectionRef = useRef(null)
  const timersRef = useRef([])
  const busyRef = useRef(false)

  // Phases: idle -> reset -> drop -> fan -> ready
  const [phase, setPhase] = useState('idle')
  const [viewMode, setViewMode] = useState('fan') // 'fan' | 'grid'
  const [deck, setDeck] = useState([0, 1, 2]) // deck[0] = center/front, [1] = left, [2] = right
  const [imgError, setImgError] = useState({})

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t))
    timersRef.current = []
  }

  const pushTimer = (fn, ms) => {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
    return id
  }

  const startDropAndFan = useCallback((resetFirst = false) => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    setViewMode('fan')
    setDeck([0, 1, 2])

    const beginDrop = () => {
      setPhase('drop')

      // After cards drop into center stack -> smoothly fan out
      pushTimer(() => {
        setPhase('fan')
      }, 680)

      // Fan settled -> interactive ready state
      pushTimer(() => {
        setPhase('ready')
        pushTimer(() => {
          busyRef.current = false
        }, 120)
      }, 1380)
    }

    if (resetFirst) {
      // Instantly reset above viewport without animating backwards
      setPhase('reset')
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          beginDrop()
        })
      })
    } else {
      beginDrop()
    }
  }, [])

  const bringToFront = (projectIndex) => {
    if (viewMode === 'grid' || busyRef.current) return
    if (deck[0] === projectIndex) return
    setDeck((prev) => [
      projectIndex,
      ...prev.filter((id) => id !== projectIndex),
    ])
  }

  const rotateDeck = (dir) => {
    if (viewMode === 'grid') return
    setDeck((prev) =>
      dir === 'next'
        ? [...prev.slice(1), prev[0]]
        : [prev[prev.length - 1], ...prev.slice(0, -1)]
    )
  }

  const toggleViewMode = () => {
    setViewMode((m) => (m === 'fan' ? 'grid' : 'fan'))
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setPhase('ready')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startDropAndFan(false)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      clearTimers()
    }
  }, [startDropAndFan])

  return (
    <section id="projects" className="section projects" ref={sectionRef}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">My Work</span>
          <h2 className="section-title">My Projects</h2>

          <div className="projects-controls">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={toggleViewMode}
              aria-label="Toggle between card fan and grid view"
            >
              {viewMode === 'fan' ? (
                <>
                  <LayoutGrid size={15} /> Show All Grid
                </>
              ) : (
                <>
                  <Layers size={15} /> 3D Card Fan
                </>
              )}
            </button>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => startDropAndFan(true)}
              aria-label="Replay stack drop and fan animation"
            >
              <RotateCcw size={15} /> Replay Animation
            </button>
          </div>
        </div>

        <div className={`projects-stage phase-${phase} mode-${viewMode}`}>
          <div className="projects-deck">
            {projects.map(
              ({ title, description, stack, Icon, image, github, demo }, i) => {
                const slot = Math.max(0, deck.indexOf(i))
                const showFallback = imgError[i] || !image
                const isCenter = viewMode === 'fan' && slot === 0

                return (
                  <article
                    key={title}
                    className={`project-card pc-${i + 1} slot-${slot}`}
                    style={{ '--i': i, '--slot': slot }}
                    onClick={() => bringToFront(i)}
                    aria-label={`${title}${
                      isCenter ? ' (active card)' : ' - tap to bring to front'
                    }`}
                  >
                    <div className="project-media">
                      {!showFallback ? (
                        <img
                          src={image}
                          alt={`${title} screenshot`}
                          className="project-screenshot"
                          loading="lazy"
                          onError={() =>
                            setImgError((prev) => ({ ...prev, [i]: true }))
                          }
                        />
                      ) : (
                        <div className="project-placeholder" aria-hidden="true">
                          <Icon size={48} />
                          <span>Project Screenshot</span>
                        </div>
                      )}
                      <span className="project-media-tag">{title}</span>
                    </div>

                    <div className="project-body">
                      <div className="project-title-row">
                        <h3>{title}</h3>
                        {isCenter && phase === 'ready' && (
                          <span className="project-front-badge">Active</span>
                        )}
                      </div>
                      <p>{description}</p>

                      <div className="project-stack-tags">
                        {stack.map((tech) => (
                          <span key={tech} className="chip chip-sm">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div
                        className="project-actions"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-sm btn-outline"
                        >
                          <Github size={16} /> GitHub
                        </a>

                        {demo ? (
                          <a
                            href={demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-sm btn-primary"
                          >
                            <ExternalLink size={16} /> Live Demo
                          </a>
                        ) : (
                          <span
                            className="btn btn-sm btn-disabled"
                            title="Live demo not available yet"
                          >
                            <ExternalLink size={16} /> Live Demo
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                )
              }
            )}
          </div>

          {viewMode === 'fan' && (
            <div className="fan-controls">
              <button
                type="button"
                className="fan-nav-btn"
                onClick={() => rotateDeck('prev')}
                aria-label="Previous project card"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="fan-dots" aria-hidden="true">
                {projects.map((p) => (
                  <span
                    key={p.title}
                    className={`fan-dot ${
                      deck[0] === projects.indexOf(p) ? 'active' : ''
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                className="fan-nav-btn"
                onClick={() => rotateDeck('next')}
                aria-label="Next project card"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}