import { Award } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Certifications.css'

export default function Certifications() {
  const ref = useReveal()

  return (
    <section className="section certifications" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="cert-grid">
          <div className="cert-card reveal">
            <div className="cert-icon">
              <Award size={28} />
            </div>
            <div>
              <h3>Full Stack Development in PHP with MySQL</h3>
              <p>Certification course covering full-stack web development fundamentals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}