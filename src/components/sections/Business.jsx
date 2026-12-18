import React, { useState } from 'react'
import './Business.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
const businesses = [
    { en: 'Building Works', img: '/images/business/business-1.jpg' },
    { en: 'Civil Works', img: '/images/business/business-2.jpg' },
    { en: 'Overseas Works', img: '/images/business/business-3.jpg' },
    { en: 'Housing Works', img: '/images/business/business-4.jpg' },
    { en: 'Electricity', img: '/images/business/business-5.jpg' },
]

const Business = () => {
    const { t } = useTranslation()
    const texts = t('business.items', { returnObjects: true })
    const [activeIndex, setActiveIndex] = useState(1)
    return (
        <section className='section gray business' id='business'>
            <div className="inner">
                <SectionTitle
                    eyebrow="BUSINESS"
                    title={t('business.title')}
                    linkText={t('business.link')}
                    linkClass='sm'
                />
                <ul className="cards">
                    {businesses.map((item, index) => (
                        <li
                            className={index == activeIndex ? 'active' : ''}
                            onMouseEnter={() => setActiveIndex(index)}
                            key={item.en}>
                            <img src={item.img} alt={item.en} />
                            <div className="text">
                                <p>{item.en}</p>
                                <h3>{texts[index].name}</h3>
                                <p className="desc">
                                    {texts[index].desc[0]}
                                    <br/>
                                    {texts[index].desc[1]}
                                </p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Business