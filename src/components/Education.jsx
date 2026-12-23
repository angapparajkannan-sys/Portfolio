import { GraduationCap, School, BookOpen } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Education.css'

const education = [
  {
    Icon: School,
    title: 'SSLC',
    institution: 'Government Higher Secondary School, D.G. Pudur',
    year: '2021',
    desc: 'COVID-19 Batch',
  },
  {
    Icon: BookOpen,
    title: 'HSC',
    institution: 'Government Higher Secondary School, D.G. Pudur',
    year: '2023',
    desc: 'Percentage: 75%',
  },
  {
    Icon: GraduationCap,
    title: 'B.Sc Computer Science',
    institution: 'Gobi Arts and Science College',
    year: '2024 – 2027',
    desc: 'Undergraduate Degree',
    percentage: '79.5%',
  },
]

export default function Education() {
  const ref = useReveal()

  return (
    <section id="education" className="section education" ref={ref}>
      {/* Ambient color orbs behind the glass so backdrop blur refracts color in both themes */}
      <div className="edu-ambient" aria-hidden="true">
        <span className="edu-orb edu-orb-1" />
        <span className="edu-orb edu-orb-2" />
        <span className="edu-orb edu-orb-3" />
      </div>

      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">My Journey</span>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="edu-timeline">
          {education.map(
            ({ Icon, title, institution, year, desc, percentage }, i) => (
              <div
                key={title}
                className="edu-item reveal"
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="edu-node" aria-hidden="true">
                  <div className="edu-node-glass">
                    <Icon size={15} />
                  </div>
                </div>

                <div className="edu-card">
                  <div className="edu-card-content">
                    <div className="edu-head">
                      <h3>{title}</h3>
                      <span className="edu-badge">{year}</span>
                    </div>
                    <p className="edu-inst">{institution}</p>
                    <p className="edu-desc">
                      {desc}
                      {percentage && (
                        <span className="edu-percentage">
                          {' '}
                          • Semester Percentage:{' '}
                          <strong>{percentage}</strong>
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}