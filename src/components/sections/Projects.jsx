import React from 'react'
import './Projects.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'

function ProjectRow({ item, reverse, buttonText }) {
  const [ref, inView] = useInView(0.3)
  const rowClass = ['row', reverse && 'reverse', inView && 'in-view'].filter(Boolean).join(' ')
  const descList = Array.isArray(item.desc) ? item.desc : [item.desc]
  return (
    <div ref={ref} className={rowClass}>
      <div className="photo reveal grow" style={{ '--delay': '0.3s' }}>
        <p>{item.name} <small>{item.meta}</small></p>
      </div>
      <div className="desc">
        <h3 className="reveal" style={{ '--delay': '1.6s' }}>
          {item.title}
        </h3>
        <div className="desc-wrap">

          {descList.map((line, i) => (
            <p key={i} className="reveal" style={{ '--delay': `${1.8 + i * 0.1}s` }}>
              {line}
            </p>
          ))}
        </div>
        <div className="reveal" style={{ '--delay': '2s' }}>
          <Button>{buttonText}</Button>
        </div>
      </div>
    </div>
  )
}
const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section className='section gray projects' id='projects'>
      <div className="inner">

        <SectionTitle
          eyebrow="PROJECTS"
          title={t('projects.title')}
          linkText={t('projects.link')}
          linkClass='sm'
        />
        {projects.map((item, index) => (
          <ProjectRow key={index} item={item} reverse={index % 2 === 1} buttonText={t('projects.button')} />
        ))}
      </div>
    </section>
  )
}

export default Projects