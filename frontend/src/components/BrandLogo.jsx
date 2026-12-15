import React from 'react'
import { assets } from '../assets/assets'
import { useTheme } from '../utils/theme'

// The wordmark is dark navy, so dark mode uses a light copy of the logo.
const BrandLogo = ({ className = '', alt = 'Clinova', onClick }) => {
  const [theme] = useTheme()
  return (
    <img
      onClick={onClick}
      className={className}
      src={theme === 'dark' ? assets.clinovaLogoLight : assets.clinovaLogo}
      alt={alt}
    />
  )
}

export default BrandLogo
