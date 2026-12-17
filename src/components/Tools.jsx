import {
  SiGit,
  SiGithub,
  SiVercel,
  SiFigma,
  SiCanva,
} from 'react-icons/si'
import { FileText } from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Tools.css'

const tools = [
  { name: 'Git', Icon: SiGit, color: '#F05032' },
  { name: 'GitHub', Icon: SiGithub, color: 'var(--text-primary)' },
  { name: 'Vercel', Icon: SiVercel, color: 'var(--text-primary)' },
  { name: 'MS Office', Icon: FileText, color: '#D83B01' },
  { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
  { name: 'Canva', Icon: SiCanva, color: '#00C4CC' },
]

export default function Tools() {
  const ref = useReveal()

  return (
    <section className="section tools" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">My Toolkit</span>
          <h2 className="section-title">Tools &amp; Technologies</h2>
        </div>

        <div className="tools-grid">
          {tools.map(({ name, Icon, color }, i) => (
            <div
              key={name}
              className="tool-card reveal"
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <div className="tool-icon" style={{ color }}>
                <Icon size={34} />
              </div>
              <p>{name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}