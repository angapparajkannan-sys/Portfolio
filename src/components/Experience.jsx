import { Briefcase, MapPin, Calendar } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Experience.css'

export default function Experience() {
  const ref = useReveal()

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">Where I&apos;ve Worked</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>

        <div className="exp-timeline">
          <div className="exp-item reveal">
            <div className="exp-dot" aria-hidden="true" />
            <div className="exp-card">
              <div className="exp-head">
                <div className="exp-icon">
                  <Briefcase size={22} />
                </div>
                <div>
                  <h3>UI/UX Designer &amp; Software Developer</h3>
                  <p className="exp-company">FarBx Innovations</p>
                </div>
              </div>

              <div className="exp-meta">
                <span>
                  <MapPin size={14} /> On-site Internship
                </span>
                <span>
                  <Calendar size={14} /> Internship
                </span>
              </div>

              <p className="exp-desc">
                Worked as a UI/UX Designer and Software Developer Intern, gaining
                practical exposure to design workflows, software development
                concepts, and real-world project environments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}