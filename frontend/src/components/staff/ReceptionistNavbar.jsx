import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { assets } from '../../assets/assets'
import BrandLogo from '../BrandLogo'
import { FiLogOut, FiClock, FiCheckCircle, FiCreditCard, FiUserPlus } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import LanguageSwitcher from '../LanguageSwitcher'
import ThemeToggle from '../ThemeToggle'

const ReceptionistNavbar = () => {
    const navigate = useNavigate()
    const { t } = useTranslation()
    const location = useLocation()

    const staffName = localStorage.getItem('staffName') || t('staff.staffFallback')
    const staffRole = localStorage.getItem('staffRole') || t('staff.receptionistFallback')

    const handleLogout = () => {
        localStorage.removeItem('staffToken')
        localStorage.removeItem('staffRole')
        localStorage.removeItem('staffName')
        navigate('/staff/login')
    }

    const isPending = location.pathname === '/staff/dashboard'
    const isPayments = location.pathname === '/staff/payments'
    const isConfirmed = location.pathname === '/staff/confirmed-appointments'
    const isAddPatient = location.pathname === '/staff/add-patient'

    return (
        <header className='sticky top-0 z-30 flex flex-wrap sm:flex-nowrap justify-between items-center gap-y-2 px-4 sm:px-8 py-3.5 border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-xs'>
            {/* Left: Logo & Portal Badge */}
            <div className='flex items-center gap-2.5 sm:gap-3.5'>
                <BrandLogo
                    onClick={() => navigate('/staff/dashboard')}
                    className='w-20 sm:w-36 h-auto cursor-pointer hover:opacity-90 transition-opacity'
                    alt='Clinova Logo'
                />
                <span className='hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-wide border bg-teal-50 text-teal-700 border-teal-200 capitalize'>
                    {staffRole || t('staff.receptionistFallback')}
                </span>
            </div>

            {/* Center: Navigation Links / Segmented Tabs */}
            <nav className='order-3 sm:order-none w-full sm:w-auto flex items-center gap-1 bg-gray-100/90 p-1 rounded-xl border border-gray-200/70 max-w-full overflow-x-auto shrink min-w-0'>
                <button
                    onClick={() => navigate('/staff/dashboard')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        isPending
                            ? 'bg-white text-primary shadow-xs font-semibold'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                    }`}
                    title={t('staff.pendingRequests')}
                >
                    <FiClock className='text-xs shrink-0' />
                    <span className='hidden md:inline'>{t('staff.pendingRequests')}</span>
                    <span className='md:hidden text-[11px]'>{t('staff.pendingShort')}</span>
                </button>
                <button
                    onClick={() => navigate('/staff/confirmed-appointments')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        isConfirmed
                            ? 'bg-white text-primary shadow-xs font-semibold'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                    }`}
                    title={t('staff.confirmedAppointments')}
                >
                    <FiCheckCircle className='text-xs shrink-0' />
                    <span className='hidden md:inline'>{t('staff.confirmedAppointments')}</span>
                    <span className='md:hidden text-[11px]'>{t('staff.confirmedShort')}</span>
                </button>
                <button
                    onClick={() => navigate('/staff/add-patient')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
                        isAddPatient
                            ? 'bg-white text-primary shadow-xs font-semibold'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                    }`}
                    title={t('staffPatient.addPatient')}
                >
                    <FiUserPlus className='text-xs shrink-0' />
                    <span className='hidden md:inline'>{t('staffPatient.addPatient')}</span>
                </button>
                <button
                    onClick={() => navigate('/staff/payments')}
                    className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                        isPayments
                            ? 'bg-white text-primary shadow-xs font-semibold'
                            : 'text-gray-600 hover:text-gray-900 hover:bg-white/60'
                    }`}
                    title={t('payments.tab')}
                >
                    <FiCreditCard className='text-xs shrink-0' />
                    <span className='hidden md:inline'>{t('payments.tab')}</span>
                    <span className='md:hidden text-[11px]'>{t('payments.tabShort')}</span>
                </button>
            </nav>

            {/* Right: Staff Profile & Logout */}
            <div className='flex items-center gap-1.5 sm:gap-4'>
                <LanguageSwitcher />
                <ThemeToggle />
                <div className='flex items-center gap-2 text-left'>
                    <div className='w-8 h-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-200 font-semibold text-xs shadow-xs shrink-0'>
                        {staffName.charAt(0).toUpperCase()}
                    </div>
                    <div className='hidden sm:block leading-tight'>
                        <p className='text-xs font-semibold text-gray-800 truncate max-w-[120px]'>{staffName}</p>
                        <p className='text-[10px] text-gray-500 capitalize'>{staffRole}</p>
                    </div>
                </div>

                <button
                    onClick={handleLogout}
                    className='flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-white text-xs font-medium px-3.5 sm:px-5 py-2 rounded-full transition-all shadow-xs cursor-pointer'
                >
                    <FiLogOut className='text-sm' />
                    <span className='hidden sm:inline'>{t('navbar.logout')}</span>
                </button>
            </div>
        </header>
    )
}

export default ReceptionistNavbar
