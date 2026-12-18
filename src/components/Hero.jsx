import { useEffect, useState } from 'react'
import { Github, Linkedin, Mail, Download, ArrowRight } from 'lucide-react'
import {
  SiJavascript,
  SiReact,
  SiHtml5,
  SiCss3,
  SiFigma,
  SiGit,
} from 'react-icons/si'
import useReveal from '../hooks/useReveal'
import '../styles/Hero.css'

const techLogos = [
  { Icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E', cls: 'tl-1' },
  { Icon: SiReact, name: 'React', color: '#61DAFB', cls: 'tl-2' },
  { Icon: SiHtml5, name: 'HTML5', color: '#E34F26', cls: 'tl-3' },
  { Icon: SiCss3, name: 'CSS3', color: '#1572B6', cls: 'tl-4' },
  { Icon: SiFigma, name: 'Figma', color: '#F24E1E', cls: 'tl-5' },
  { Icon: SiGit, name: 'Git', color: '#F05032', cls: 'tl-6' },
]

const ROLES = [
  'UI/UX Designer & Software Developer',
  'Full Stack Developer',
  'React Native Developer',
  'UI/UX Designer',
]

export default function Hero() {
  const ref = useReveal()

  const [roleText, setRoleText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion) {
      setRoleText(ROLES[0])
      return
    }

    const currentRole = ROLES[roleIndex]
    let timeout

    if (!isDeleting) {
      if (roleText.length < currentRole.length) {
        timeout = setTimeout(() => {
          setRoleText(currentRole.slice(0, roleText.length + 1))
        }, 70)
      } else {
        // Pause when full role is typed
        timeout = setTimeout(() => {
          setIsDeleting(true)
        }, 1800)
      }
    } else {
      if (roleText.length > 0) {
        timeout = setTimeout(() => {
          setRoleText(currentRole.slice(0, roleText.length - 1))
        }, 38)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      }
    }

    return () => clearTimeout(timeout)
  }, [roleText, isDeleting, roleIndex])

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero-bg-glow" aria-hidden="true" />

      <div className="hero-container">
        <div className="hero-left reveal">
          <p className="hero-greeting">Hello, I&apos;m</p>

          <h1 className="hero-name">
            <span className="hero-name-first">ANGAPPARAJ</span>
            <span className="hero-name-last">V K</span>
          </h1>

          <h2
            className="hero-role"
            aria-label="UI/UX Designer and Software Developer"
          >
            <span className="hero-role-text" aria-hidden="true">
              {roleText}
            </span>
            <span className="hero-role-cursor" aria-hidden="true" />
          </h2>

          <p className="hero-intro">
            I&apos;m a passionate Computer Science student and aspiring Full Stack
            Developer with a strong interest in UI/UX design and modern web
            technologies. I enjoy transforming creative ideas into intuitive user
            experiences and building responsive, user-friendly applications. I
            continuously explore new technologies and develop practical projects
            to improve my technical and creative skills.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Explore My Projects <ArrowRight size={17} />
            </a>
            <a href="/resume.pdf" download className="btn btn-outline">
              <Download size={17} /> Download Resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/angapparajkannan-sys"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/angapparaj-v-k-56864332b/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a href="mailto:angapparajkannan@gmail.com" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-right reveal">
          <div className="profile-wrapper">
            <div className="profile-image">
              <img src="/profile.png" alt="Angapparaj V K" loading="eager" />
            </div>

            {techLogos.map(({ Icon, name, color, cls }) => (
              <div
                key={name}
                className={`tech-logo ${cls}`}
                aria-label={name}
                title={name}
              >
                <Icon size={22} color={color} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}