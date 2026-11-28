import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { FiDollarSign, FiCalendar, FiUsers, FiClock, FiCheck, FiX } from 'react-icons/fi'

const DoctorDashboard = () => {
    const { dToken, dashData, getDashData, cancelAppointment, completeAppointment } = useContext(DoctorContext)
    const { slotDateFormat, currency } = useContext(AppContext)

    useEffect(() => {
        if (dToken) {
            getDashData()
        }
    }, [dToken])

    if (!dashData) {
        return (
            <div className='p-6 text-center text-gray-500 text-sm'>
                Loading dashboard metrics...
            </div>
        )
    }

    return (
        <div className='p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl'>
            {/* Page Header */}
            <div>
                <h1 className='text-2xl font-bold text-gray-800'>Doctor Dashboard</h1>
                <p className='text-xs text-gray-500 mt-0.5'>Welcome back! Here is an overview of your practice today.</p>
            </div>

            {/* Metrics Grid */}
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-5'>
                {/* Earnings Card */}
                <div className='bg-white border border-[#C9D8FF] rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4'>
                    <div className='w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-2xl shrink-0'>
                        <FiDollarSign />
                    </div>
                    <div>
                        <p className='text-2xl font-bold text-gray-800'>{currency} {dashData.earnings}</p>
                        <p className='text-xs font-semibold text-gray-500 uppercase tracking-wider mt-0.5'>Total Earnings</p>
                    </div>
                </div>

                {/* Appointments Card */}
                <div className='bg-white border border-[#C9D8FF] rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4'>
                    <div className='w-13 h-13 rounded-2xl bg-blue-50 border border-blue-100 text-primary flex items-center justify-center text-2xl shrink-0'>
                        <FiCalendar />
                    </div>
                    <div>
                        <p className='text-2xl font-bold text-gray-800'>{dashData.appointments}</p>
                        <p className='text-xs font-semibold text-gray-500 uppercase tracking-wider mt-0.5'>Appointments</p>
                    </div>
                </div>

                {/* Patients Card */}
                <div className='bg-white border border-[#C9D8FF] rounded-xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4'>
                    <div className='w-13 h-13 rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center text-2xl shrink-0'>
                        <FiUsers />
                    </div>
                    <div>
                        <p className='text-2xl font-bold text-gray-800'>{dashData.patients}</p>
                        <p className='text-xs font-semibold text-gray-500 uppercase tracking-wider mt-0.5'>Total Patients</p>
                    </div>
                </div>
            </div>

            {/* Latest Bookings Card */}
            <div className='bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden'>
                <div className='flex items-center gap-2 px-6 py-4 border-b border-gray-200 bg-gray-50/70'>
                    <FiClock className='text-primary text-base' />
                    <p className='font-semibold text-gray-800 text-sm'>Latest Bookings</p>
                </div>

                <div className='divide-y divide-gray-100'>
                    {dashData.latestAppointments && dashData.latestAppointments.length > 0 ? (
                        dashData.latestAppointments.slice(0, 5).map((item, index) => (
                            <div className='flex items-center justify-between px-6 py-3.5 gap-4 hover:bg-blue-50/30 transition-colors' key={index}>
                                <div className='flex items-center gap-3.5 flex-1 min-w-0'>
                                    <img className='rounded-full w-10 h-10 object-cover border border-gray-200 shrink-0' src={item.userData.image} alt={item.userData.name} />
                                    <div className='min-w-0'>
                                        <p className='text-sm font-semibold text-gray-800 truncate'>{item.userData.name}</p>
                                        <p className='text-xs text-gray-500'>Booking on {slotDateFormat(item.slotDate)}</p>
                                    </div>
                                </div>

                                <div className='shrink-0'>
                                    {item.cancelled ? (
                                        <span className='px-2.5 py-1 text-xs font-semibold rounded-full bg-red-50 text-red-700 border border-red-200'>
                                            Cancelled
                                        </span>
                                    ) : item.isCompleted ? (
                                        <span className='px-2.5 py-1 text-xs font-semibold rounded-full bg-green-50 text-green-700 border border-green-200'>
                                            Completed
                                        </span>
                                    ) : (
                                        <div className='flex items-center gap-2'>
                                            <button
                                                onClick={() => cancelAppointment(item._id)}
                                                title='Cancel Appointment'
                                                className='w-8 h-8 rounded-lg flex items-center justify-center border border-red-200 text-red-600 bg-red-50/50 hover:bg-red-100 transition-all cursor-pointer'
                                            >
                                                <FiX className='text-sm' />
                                            </button>
                                            <button
                                                onClick={() => completeAppointment(item._id)}
                                                title='Mark as Completed'
                                                className='w-8 h-8 rounded-lg flex items-center justify-center border border-green-200 text-green-600 bg-green-50/50 hover:bg-green-100 transition-all cursor-pointer'
                                            >
                                                <FiCheck className='text-sm' />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className='p-8 text-center text-xs text-gray-400'>
                            No recent bookings found.
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default DoctorDashboard
