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
    stack: ['React.js', 'JavaScript', 'CSS3', 'Django', 'Python'],
    Icon: MapPin,
    image: '/projects/traveloop.png',
    github: 'https://github.com/angapparajkannan-sys',
    demo: 'https://travel-loop-snowy.vercel.app/',
  },
  {
    title: 'Code Quest',
    description:
      'A gamified coding practice dashboard with problems solved, total points, submission tracking, daily streaks, language unlock status, and progress overview.',
    stack: ['React.js', 'JavaScript', 'CSS3', 'Django', 'Python'],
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

  // Phases: idle -> falling -> deck-shuffle -> dealing -> perfect
  const [phase, setPhase] = useState('idle')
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

  const runSequence = useCallback((withFall = true) => {
    if (busyRef.current) return
    busyRef.current = true
    clearTimers()

    if (withFall) {
      // 1. Fast one-by-one fall into center stack (~0.52s)
      setPhase('falling')

      // 2. Fast 3D riffle shuffle (~0.86s)
      pushTimer(() => {
        setPhase('deck-shuffle')
      }, 560)

      // 3. Fast card deal out to final slots (~0.56s)
      pushTimer(() => {
        setPhase('dealing')
      }, 1460)

      // 4. Perfect showcase
      pushTimer(() => {
        setPhase('perfect')
        pushTimer(() => {
          busyRef.current = false
        }, 300)
      }, 2060)
    } else {
      // Direct shuffle -> deal -> perfect (~1.5s)
      setPhase('deck-shuffle')

      pushTimer(() => {
        setPhase('dealing')
      }, 900)

      pushTimer(() => {
        setPhase('perfect')
        pushTimer(() => {
          busyRef.current = false
        }, 300)
      }, 1500)
    }
  }, [])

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
            runSequence(true)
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
  }, [runSequence])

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
              onClick={() => runSequence(false)}
              aria-label="Run 3D card shuffle and deal animation"
            >
              <Shuffle size={15} /> Shuffle Cards
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => runSequence(true)}
              aria-label="Replay full animation sequence"
            >
              <RotateCcw size={15} /> Replay All
            </button>
          </div>
        </div>

        <div className={`projects-stage phase-${phase}`}>
          <div className="projects-deck">
            {projects.map(
              ({ title, description, stack, Icon, image, github, demo }, i) => {
                const showFallback = imgError[i] || !image

                return (
                  <article
                    key={title}
                    className={`project-card pc-${i + 1}`}
                    style={{ '--i': i }}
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
                      </div>
                      <p>{description}</p>

                      <div className="project-stack-tags">
                        {stack.map((tech) => (
                          <span key={tech} className="chip chip-sm">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="project-actions">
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