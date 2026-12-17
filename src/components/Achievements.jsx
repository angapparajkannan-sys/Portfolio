import { GraduationCap, Trophy, Award } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Achievements.css'

const achievements = [
  {
    Icon: GraduationCap,
    title: 'First Graduate in My Family',
    desc: 'Proud to be the first graduate in my family, inspiring future generations to pursue education.',
    featured: false,
  },
  {
    Icon: Trophy,
    title: 'First Prize – Web Design Event',
    desc: 'Won first prize in a Web Design event for Responsive Web Design Development.',
    featured: true,
  },
  {
    Icon: Award,
    title: 'Odoo Hackathon Participant',
    desc: 'Participated in the Odoo Hackathon, collaborating with a team to build innovative solutions.',
    featured: false,
  },
]

export default function Achievements() {
  const ref = useReveal()

  return (
    <section id="achievements" className="section achievements" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">Recognition</span>
          <h2 className="section-title">Achievements</h2>
        </div>

        <div className="ach-grid">
          {achievements.map(({ Icon, title, desc, featured }, i) => (
            <div
              key={title}
              className={`ach-card reveal ${featured ? 'featured' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="ach-icon">
                <Icon size={26} />
              </div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}