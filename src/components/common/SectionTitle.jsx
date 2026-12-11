import React from 'react'
import Button from './Button'
const SectionTitle = ({ eyebrow, title, linkText, linkClass }) => {
    return (
        <div className='section-title'>
            <div>
                <p className="eyebrow">{eyebrow}</p>
                <h2>{title}</h2>
                {linkText && <Button children={linkText} className={linkClass} />}
            </div>
        </div>
    )
}

export default SectionTitle