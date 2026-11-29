import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import { AppContext } from '../../context/AppContext'
import { AdminContext } from '../../context/AdminContext'

// Clinic-wide settings (admin only): currency shown next to every fee.
const Settings = () => {
    const { backendUrl, currency, getSettings } = useContext(AppContext)
    const { aToken } = useContext(AdminContext)
    const { t } = useTranslation()
    const [value, setValue] = useState(currency)
    const [saving, setSaving] = useState(false)

    useEffect(() => { setValue(currency) }, [currency])

    const save = async () => {
        setSaving(true)
        try {
            const { data } = await axios.put(backendUrl + '/api/settings', { currency: value }, { headers: { aToken } })
            if (data.success) {
                toast.success(t('settings.saved'))
                getSettings()
            } else {
                toast.error(data.message || t('settings.failed'))
            }
        } catch (error) {
            toast.error(t('settings.failed'))
        }
        setSaving(false)
    }

    return (
        <div className='w-full max-w-lg'>
            <h1 className='text-xl font-semibold text-gray-800 mb-6'>{t('settings.title')}</h1>
            <div className='bg-white border rounded-xl p-6 flex flex-col gap-4'>
                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-1'>{t('settings.currencyLabel')}</label>
                    <input
                        type='text'
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder='EGP'
                        maxLength={12}
                        className='border rounded-lg px-3 py-2 w-40 focus:outline-none focus:border-primary'
                    />
                    <p className='text-xs text-gray-400 mt-2'>{t('settings.currencyHint', { currency: value || 'EGP' })}</p>
                </div>
                <button
                    onClick={save}
                    disabled={saving || !value.trim()}
                    className='bg-primary text-white px-8 py-2 rounded-full text-sm w-fit disabled:opacity-50'
                >
                    {saving ? t('settings.saving') : t('settings.save')}
                </button>
            </div>
        </div>
    )
}

export default Settings
