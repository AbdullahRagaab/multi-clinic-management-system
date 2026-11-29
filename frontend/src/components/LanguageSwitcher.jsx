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
      className={`appearance-none border border-gray-300 rounded-full bg-white text-gray-700 text-xs py-1.5 cursor-pointer focus:outline-none pl-3 pr-7 rtl:pl-7 rtl:pr-3 bg-no-repeat bg-[position:right_0.5rem_center] rtl:bg-[position:left_0.5rem_center] bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22 viewBox=%220 0 10 6%22><path d=%22M1 1l4 4 4-4%22 stroke=%22%23666%22 stroke-width=%221.5%22 fill=%22none%22 stroke-linecap=%22round%22/></svg>')] ${className}`}
    >
      {LANGUAGES.map((l) => (
        <option key={l.code} value={l.code}>{l.label}</option>
      ))}
    </select>
  )
}

export default LanguageSwitcher
