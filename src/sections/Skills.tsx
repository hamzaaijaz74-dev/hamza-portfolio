import { skills, tools } from '../data/content'
import SplitText from '../components/SplitText'
import Marquee from '../components/Marquee'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <p className="label" data-reveal>02 / Skills</p>
      <SplitText className="h2" text="The stack behind every system I build." />
      <div className="chips">
        {skills.map((s) => (
          <span className="chip" key={s} data-reveal data-cursor="">
            {s}
          </span>
        ))}
      </div>
      <div className="marquee-wrap">
        <Marquee items={tools} />
        <Marquee items={tools.slice().reverse()} reverse />
      </div>
    </section>
  )
}
