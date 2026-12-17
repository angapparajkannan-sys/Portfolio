import { Lightbulb, Puzzle, BookOpen } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/About.css'

const highlights = [
  {
    Icon: Lightbulb,
    title: 'Creative Thinker',
    desc: 'Turning imagination into intuitive, elegant digital experiences.',
  },
  {
    Icon: Puzzle,
    title: 'Problem Solver',
    desc: 'Breaking down complex challenges into clean, effective solutions.',
  },
  {
    Icon: BookOpen,
    title: 'Continuous Learner',
    desc: 'Always exploring new technologies and improving every day.',
  },
]

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">Who I Am</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I am a dedicated B.Sc Computer Science student at Gobi Arts and
              Science College with a passion for technology, creative
              problem-solving, and innovation. My interests lie in Full Stack
              Development and UI/UX Design, where I combine technical knowledge
              with creative thinking to build meaningful digital experiences. I
              enjoy learning new technologies, developing real-world projects,
              and continuously improving my skills to achieve my goal of
              becoming a professional Full Stack Developer.
            </p>

            <div className="about-interests">
              <h3>Career Interests</h3>
              <div className="interest-chips">
                <span className="chip">Full Stack Developer</span>
                <span className="chip">UI/UX Designer</span>
              </div>
            </div>

            <div className="about-goal">
              <h3>Career Goal</h3>
              <p>
                To become a professional Full Stack Developer and build
                innovative, scalable, and user-friendly applications.
              </p>
            </div>
          </div>

          <div className="about-cards">
            {highlights.map(({ Icon, title, desc }, i) => (
              <div
                key={title}
                className="about-card reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="about-card-icon">
                  <Icon size={22} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}