import React from 'react'
import './Logo.css'


const Logo = () => {
  return (
    <a href='#' className='logo'>
      <span className='mark' aria-hidden="true">
        <img src="/images/Logo-gray.svg" alt="Logo" />
      </span>
    </a>
  )
}

export default Logo