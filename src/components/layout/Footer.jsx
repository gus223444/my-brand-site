import React, { useState, useEffect, useRef } from 'react'
import './Footer.css'
import { useTranslation } from 'react-i18next'

const menuIds = ['about', 'business', 'about', 'sustain', 'projects', 'news', 'contact']

const Footer = () => {
    const [isOpen, setIsOpen] = useState(false)
    const { t } = useTranslation()
    const menus = t('footer.menus', { returnObjects: true })
    const familySites = t('footer.familySites', { returnObjects: true })
    const [showTop, setShowTop] = useState(false)


    useEffect(() => {
        const header = document.querySelector('header')
        const headerH = header ? header.offsetHeight : 0

        // console.log(headerH);
        const onScroll = () => {
            const hero = document.querySelector('.hero')
            const heroBottom = hero ? hero.offsetHeight - headerH : 0

            setShowTop(window.scrollY > heroBottom)
        }

        onScroll()
        window.addEventListener('scroll', onScroll)

        return () => window.removeEventListener('scroll', onScroll)

    }, [])

    const scrollToTop = (e) => {
        e.preventDefault()
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <footer className='footer'>
            <div className="inner">
                <div className="top">
                    <div className="logo"/>
                    <div className={isOpen ? 'family open' : 'family'}>
                        <button type='button' onClick={() => setIsOpen(!isOpen)}>
                            FAMILY SITE <span className="arrow">⌄</span>
                        </button>
                        {isOpen && (
                            <ul>
                                {familySites.map((site) => (
                                    <li key={site}>
                                        <a href="#">{site}</a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
                <ul className="fnb">
                    {menus.map((menu, index) => (
                        <li key={menu}>
                            <a href={`#${menuIds[index]}`}>
                                {menu}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="bottom">
                    <address>
                        {t('footer.address')}
                        <br />
                        {t('footer.number')}
                    </address>
                    <div className="policy">
                        <a href="#" className="strong">{t('footer.privacy')}</a>
                        <a href="#" >{t('footer.terms')}</a>
                    </div>
                </div>
                <p className="copy">
                    {t('footer.copy')}
                </p>
                <div className='link'>
                    <p className="picture">
                        {t('footer.picture')}
                    </p>
                    <p className="source">
                        {t('footer.source')}
                    </p>
                </div>
            </div>
            <a href="#top" className={showTop ? 'top-btn show' : 'top-btn'}>
                TOP
            </a>
        </footer>
    )
}

export default Footer