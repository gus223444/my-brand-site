import React from 'react'
import './Projects.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
const projectImage = [
    { img: '/images/projects/projects-1.jpg' },
    { img: '/images/projects/projects-2.jpg' }
]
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
                    <div key={index} className={index % 2 == 1 ? 'row reverse' : 'row'}>
                        <div className="photo">
                            <img src={projectImage[index].img} alt={item.name} />
                            <p>{item.name} <small>{item.meta}</small></p>
                        </div>
                        <div className="desc">
                            <h3>
                                {item.title[0]}
                                <br />
                                {item.title[1]}
                                <br />
                                {item.title[2]}
                            </h3>
                            <p>
                                {item.desc[0]}
                                <br/>
                                {item.desc[1]}
                                <br/>
                                {item.desc[2]}
                            </p>
                            <Button>{t('projects.button')}</Button>
                        </div>

                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects