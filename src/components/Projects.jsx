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

  // Phases: idle -> falling -> shuffling -> fanning -> perfect
  const [phase, setPhase] = useState('idle')

  // deck[0] = front card, deck[1] = middle, deck[2] = back
  const [deck, setDeck] = useState([0, 1, 2])

  // Fallback if screenshot file is missing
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

  // Full sequence: 3D Shuffle -> 3D Fan -> Perfect Showcase
  const runShuffleFanSequence = useCallback((rotateBy = 1) => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    setPhase('shuffling')

    pushTimer(() => {
      setDeck((prev) => {
        const step = ((rotateBy % prev.length) + prev.length) % prev.length
        return [...prev.slice(step), ...prev.slice(0, step)]
      })
    }, 420)

    pushTimer(() => {
      setPhase('fanning')
    }, 980)

    pushTimer(() => {
      setPhase('perfect')
      pushTimer(() => {
        busyRef.current = false
      }, 750)
    }, 1950)
  }, [])

  // Replay full animation: Falling -> Shuffle -> Fan -> Perfect
  const replayAll = useCallback(() => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    setDeck([0, 1, 2])
    setPhase('falling')

    // After 2s of falling -> 3D shuffle
    pushTimer(() => {
      setPhase('shuffling')
    }, 2000)

    // Shuffle crossover
    pushTimer(() => {
      setDeck((prev) => [...prev.slice(1), ...prev.slice(0, 1)])
    }, 2420)

    // Fan out in 3D
    pushTimer(() => {
      setPhase('fanning')
    }, 3000)

    // Perfect showcase
    pushTimer(() => {
      setPhase('perfect')
      pushTimer(() => {
        busyRef.current = false
      }, 750)
    }, 3950)
  }, [])

  const bringToFront = (projectIndex) => {
    if (busyRef.current) return
    if (phase !== 'shuffling' && phase !== 'fanning') return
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
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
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
              onClick={() => runShuffleFanSequence(1)}
              aria-label="3D shuffle and fan project cards"
            >
              <Shuffle size={15} /> Shuffle &amp; Fan
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={replayAll}
              aria-label="Replay falling, shuffling and fanning animation"
            >
              <RotateCcw size={15} /> Replay Animation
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