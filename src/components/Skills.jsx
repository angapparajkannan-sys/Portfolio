import {
  SiFigma,
  SiCanva,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiPython,
  SiDjango,
  SiNodedotjs,
  SiMysql,
  SiPostgresql,
} from 'react-icons/si'
import {
  PenTool,
  Layers,
  MonitorSmartphone,
  Server,
  Database,
} from 'lucide-react'
import useReveal from '../hooks/useReveal'
import '../styles/Skills.css'

const categories = [
  {
    title: 'UI/UX Design',
    Icon: PenTool,
    skills: [
      { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
      { name: 'Canva', Icon: SiCanva, color: '#00C4CC' },
      { name: 'Wireframing', Icon: Layers, color: '#3B82F6' },
      { name: 'Prototyping', Icon: Layers, color: '#3B82F6' },
      { name: 'Responsive Design', Icon: MonitorSmartphone, color: '#3B82F6' },
    ],
  },
  {
    title: 'Frontend Development',
    Icon: MonitorSmartphone,
    skills: [
      { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', Icon: SiCss3, color: '#1572B6' },
      { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React.js', Icon: SiReact, color: '#61DAFB' },
      { name: 'React Native', Icon: SiReact, color: '#61DAFB' },
    ],
  },
  {
    title: 'Backend Development',
    Icon: Server,
    skills: [
      { name: 'Python', Icon: SiPython, color: '#3776AB' },
      { name: 'Django', Icon: SiDjango, color: '#092E20' },
      { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
    ],
  },
  {
    title: 'Database',
    Icon: Database,
    skills: [
      { name: 'MySQL', Icon: SiMysql, color: '#4479A1' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'SQL', Icon: Database, color: '#3B82F6' },
    ],
  },
]

export default function Skills() {
  const ref = useReveal()

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container">
        <div className="section-head reveal">
          <span className="section-tag">What I Know</span>
          <h2 className="section-title">My Skills</h2>
        </div>

        <div className="skills-grid">
          {categories.map(({ title, Icon: CatIcon, skills }, i) => (
            <div
              key={title}
              className="skill-card reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="skill-card-head">
                <div className="skill-card-icon">
                  <CatIcon size={22} />
                </div>
                <h3>{title}</h3>
              </div>
              <ul className="skill-list">
                {skills.map(({ name, Icon, color }) => (
                  <li key={name} className="skill-item">
                    <span className="skill-item-icon">
                      <Icon size={18} color={color} />
                    </span>
                    <span className="skill-item-name">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}