import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import ReceptionistNavbar from '../../components/staff/ReceptionistNavbar'
import { useTranslation } from 'react-i18next'
import { toastApiError, translateApiMessage } from '../../utils/apiError'

// Reception adds a patient who walked in without signing up themselves.
const StaffAddPatient = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const staffToken = localStorage.getItem('staffToken')

    const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', gender: 'Not Selected', dob: '' })
    const [saving, setSaving] = useState(false)
    const [added, setAdded] = useState(null)

    useEffect(() => {
        if (!staffToken) navigate('/staff/login')
    }, [])

    const set = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

    const submit = async (e) => {
        e.preventDefault()
        try {
            setSaving(true)
            const { data } = await axios.post(backendUrl + '/api/staff/patient', form, {
                headers: { Authorization: `Bearer ${staffToken}` },
            })
            if (data.success) {
                toast.success(t('staffPatient.added'))
                setAdded(data.patient)
                setForm({ name: '', email: '', phone: '', password: '', gender: 'Not Selected', dob: '' })
            } else {
                toast.error(translateApiMessage(data.message))
            }
        } catch (error) {
            if (error.response?.status === 401 || error.response?.status === 403) {
                localStorage.removeItem('staffToken')
                navigate('/staff/login')
            } else {
                toastApiError(error)
            }
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className='min-h-screen bg-[#F8F9FD]'>
            <ReceptionistNavbar />
            <div className='p-4 sm:p-6 max-w-2xl mx-auto'>
                <div className='bg-white border border-gray-200 rounded-xl shadow-sm p-5 sm:p-6'>
                    <h1 className='text-lg font-semibold text-gray-800'>{t('staffPatient.heading')}</h1>
                    <p className='text-xs text-gray-500 mt-1'>{t('staffPatient.subheading')}</p>

                    {added && (
                        <div data-testid='patient-added' className='mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800'>
                            <p className='font-medium'>{t('staffPatient.added')}: {added.name} ({added.patientId})</p>
                            <p className='text-xs mt-1'>{t('staffPatient.hint')}</p>
                            <button type='button' onClick={() => setAdded(null)} className='mt-2 text-xs underline cursor-pointer'>
                                {t('staffPatient.done')}
                            </button>
                        </div>
                    )}

                    <form onSubmit={submit} className='mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm'>
                        <label className='block sm:col-span-2'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.name')}</span>
                            <input required value={form.name} onChange={set('name')} className='mt-1 w-full border border-gray-300 rounded-lg p-2' />
                        </label>
                        <label className='block'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.email')}</span>
                            <input required type='email' value={form.email} onChange={set('email')} className='mt-1 w-full border border-gray-300 rounded-lg p-2' />
                        </label>
                        <label className='block'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.phone')}</span>
                            <input required type='tel' value={form.phone} onChange={set('phone')} className='mt-1 w-full border border-gray-300 rounded-lg p-2' />
                        </label>
                        <label className='block'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.password')}</span>
                            <input required minLength={8} type='text' value={form.password} onChange={set('password')} className='mt-1 w-full border border-gray-300 rounded-lg p-2' />
                        </label>
                        <label className='block'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.gender')}</span>
                            <select value={form.gender} onChange={set('gender')} className='mt-1 w-full border border-gray-300 rounded-lg p-2 bg-white'>
                                <option value='Not Selected'>{t('common.na')}</option>
                                <option value='Male'>{t('staffPatient.male')}</option>
                                <option value='Female'>{t('staffPatient.female')}</option>
                            </select>
                        </label>
                        <label className='block sm:col-span-2'>
                            <span className='text-xs text-gray-500'>{t('staffPatient.dob')}</span>
                            <input type='date' value={form.dob} onChange={set('dob')} className='mt-1 w-full border border-gray-300 rounded-lg p-2' />
                        </label>
                        <div className='sm:col-span-2 flex justify-end gap-2 mt-2'>
                            <button type='submit' disabled={saving} className='px-5 py-2 rounded-full bg-primary text-white text-sm font-medium disabled:opacity-60 cursor-pointer'>
                                {saving ? t('staffPatient.adding') : t('staffPatient.submit')}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default StaffAddPatient
