import { useEffect, useRef, useState, useCallback } from 'react'
import {
  Github,
  ExternalLink,
  ClipboardCheck,
  Code2,
  MapPin,
  Shuffle,
  RotateCcw,
} from 'lucide-react'
import '../styles/Projects.css'

const projects = [
  {
    title: 'On Duty Request and Approval System',
    description:
      'A web-based On Duty (OD) management system with role-based access where students apply for OD requests, track pending/approved/rejected status, and staff review and approve them.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Django', 'MySQL'],
    Icon: ClipboardCheck,
    image: '/projects/od-system.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: 'https://od-management-system-j2wgofpe2-angapparaj.vercel.app/?v=final',
  },
  {
    title: 'Travel Loop',
    description:
      'Traveloop – a modern travel planning dashboard to track estimated budgets, upcoming trips, and recent trip itineraries like Paris, Tokyo, and Bali with a clean responsive UI.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Node.js'],
    Icon: MapPin,
    image: '/projects/traveloop.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: 'https://travel-loop-snowy.vercel.app/',
  },
  {
    title: 'Code Quest',
    description:
      'A gamified coding practice dashboard with problems solved, total points, submission tracking, daily streaks, language unlock status, and progress overview.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Node.js'],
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

  // Phases:
  // idle -> falling -> deck-shuffle -> fanning -> perfect
  const [phase, setPhase] = useState('idle')
  const [deck, setDeck] = useState([0, 1, 2])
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

  // Full Deck Shuffle -> Fan -> Perfect Showcase
  const runDeckShuffle = useCallback((rotateBy = 1) => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    setPhase('deck-shuffle')

    // Mid-shuffle deck cut / crossover swap
    pushTimer(() => {
      setDeck((prev) => {
        const step = ((rotateBy % prev.length) + prev.length) % prev.length
        return [...prev.slice(step), ...prev.slice(0, step)]
      })
    }, 460)

    // Fan out in 3D
    pushTimer(() => {
      setPhase('fanning')
    }, 1050)

    // Settle into clean perfect showcase
    pushTimer(() => {
      setPhase('perfect')
      pushTimer(() => {
        busyRef.current = false
      }, 760)
    }, 2050)
  }, [])

  // Full sequence: Fall one-by-one -> 2s -> Deck Shuffle -> Fan -> Perfect Showcase
  const replayAll = useCallback(() => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    setDeck([0, 1, 2])
    setPhase('falling')

    // After 2 seconds of falling -> Deck Shuffle
    pushTimer(() => {
      setPhase('deck-shuffle')
    }, 2000)

    // Mid-shuffle crossover
    pushTimer(() => {
      setDeck((prev) => [...prev.slice(1), ...prev.slice(0, 1)])
    }, 2460)

    // Fan out in 3D
    pushTimer(() => {
      setPhase('fanning')
    }, 3050)

    // Perfect Showcase (cards shown properly)
    pushTimer(() => {
      setPhase('perfect')
      pushTimer(() => {
        busyRef.current = false
      }, 760)
    }, 4050)
  }, [])

  const bringToFront = (projectIndex) => {
    if (busyRef.current) return
    if (phase !== 'deck-shuffle' && phase !== 'fanning') return
    if (deck[0] === projectIndex) return

    setDeck((prev) => [
      projectIndex,
      ...prev.filter((id) => id !== projectIndex),
    ])
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setPhase('perfect')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            replayAll()
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      clearTimers()
    }
  }, [replayAll])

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
              onClick={() => runDeckShuffle(1)}
              aria-label="3D deck shuffle project cards"
            >
              <Shuffle size={15} /> Deck Shuffle
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={replayAll}
              aria-label="Replay falling, deck shuffle, fan and showcase animation"
            >
              <RotateCcw size={15} /> Replay All
            </button>
          </div>
        </div>

        <div className={`projects-stage phase-${phase}`}>
          <div className="projects-deck">
            {projects.map(
              (
                { title, description, stack, Icon, image, github, demo },
                i
              ) => {
                const slot = Math.max(0, deck.indexOf(i))
                const showFallback = imgError[i] || !image

                return (
                  <article
                    key={title}
                    className={`project-card pc-${i + 1} slot-${slot}`}
                    style={{ '--i': i, '--slot': slot }}
                    onClick={() => bringToFront(i)}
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
                        {phase !== 'perfect' && slot === 0 && (
                          <span className="project-front-badge">Top Card</span>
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
        </div>
      </div>
    </section>
  )
}