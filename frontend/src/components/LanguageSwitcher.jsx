import React from 'react'
import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '../i18n'

// Compact language dropdown used in the patient navbar and the admin/staff top bars.
const LanguageSwitcher = ({ className = '' }) => {
  const { i18n, t } = useTranslation()
  return (
    <select
      aria-label={t('common.language')}
      value={i18n.language}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      className={`border border-gray-300 rounded-full bg-white text-gray-700 text-xs px-2 py-1.5 cursor-pointer focus:outline-none ${className}`}
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>{l.label}</option>
      ))}
    </select>
  )
}

export default LanguageSwitcher
