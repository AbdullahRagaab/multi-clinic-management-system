import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const ConfirmedAppointments = () => {
    const navigate = useNavigate()
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const staffToken = localStorage.getItem('staffToken')
    const staffName = localStorage.getItem('staffName') || 'Staff'
    const staffRole = localStorage.getItem('staffRole') || 'receptionist'

    const [appointments, setAppointments] = useState([])
    const [loading, setLoading] = useState(true)
    const [checkingIn, setCheckingIn] = useState({})

    const handleLogout = () => {
        localStorage.removeItem('staffToken')
        localStorage.removeItem('staffRole')
        localStorage.removeItem('staffName')
        navigate('/staff/login')
    }

    const fetchConfirmedAppointments = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get(
                backendUrl + '/api/appointment-request/appointments/confirmed',
                { headers: { Authorization: `Bearer ${staffToken}` } }
            )

            if (data.success) {
                setAppointments(data.appointments || [])
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            if (error.response?.status === 401 || error.response?.status === 403) {
                toast.error('Session expired. Please log in again.')
                handleLogout()
            } else {
                toast.error(error.response?.data?.message || error.message)
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (!staffToken) {
            navigate('/staff/login')
            return
        }
        fetchConfirmedAppointments()
    }, [])

    const handleCheckIn = async (appointmentId) => {
        try {
            setCheckingIn(prev => ({ ...prev, [appointmentId]: true }))
            const { data } = await axios.patch(
                backendUrl + `/api/appointment-request/${appointmentId}/check-in`,
                {},
                { headers: { Authorization: `Bearer ${staffToken}` } }
            )

            if (data.success) {
                toast.success(data.message || 'Patient checked in successfully')
                setAppointments(prev => prev.filter(a => a._id.toString() !== appointmentId.toString()))
            } else {
                toast.error(data.message || 'Check-in failed')
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || 'Could not check in — appointment may already be checked in.')
        } finally {
            setCheckingIn(prev => ({ ...prev, [appointmentId]: false }))
        }
    }

    const formatSlotDate = (slotDate) => {
        if (!slotDate) return 'N/A'
        // slotDate stored as "YYYY-MM-DD"
        const d = new Date(slotDate)
        return isNaN(d.getTime()) ? slotDate : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Header bar */}
            <div className='bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between'>
                <div>
                    <p className='text-lg font-semibold text-gray-800'>Staff Dashboard</p>
                    <p className='text-xs text-gray-500 capitalize'>{staffRole} · {staffName}</p>
                </div>
                <div className='flex items-center gap-3'>
                    <button
                        onClick={() => navigate('/staff/dashboard')}
                        className='text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-all cursor-pointer'
                    >
                        ← Pending Requests
                    </button>
                    <button
                        onClick={handleLogout}
                        className='text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-all cursor-pointer'
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Main content */}
            <div className='max-w-5xl mx-auto px-4 py-8'>
                <div className='flex items-center justify-between mb-5'>
                    <div>
                        <p className='text-xl font-semibold text-gray-800'>Confirmed Appointments</p>
                        <p className='text-xs text-gray-500 mt-0.5'>Approved appointments awaiting patient check-in</p>
                    </div>
                    <button
                        onClick={fetchConfirmedAppointments}
                        className='text-xs px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-white transition-all cursor-pointer'
                    >
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <p className='py-12 text-center text-gray-500 text-sm'>Loading confirmed appointments...</p>
                ) : appointments.length === 0 ? (
                    <div className='bg-white border rounded-xl p-10 text-center'>
                        <p className='text-gray-700 font-medium'>No confirmed appointments</p>
                        <p className='text-xs text-gray-400 mt-1'>All confirmed appointments have been checked in, or none exist yet.</p>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {appointments.map((appt) => (
                            <div key={appt._id} className='bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow'>
                                <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-3'>
                                    {/* Patient info */}
                                    <div className='space-y-1'>
                                        <div className='flex items-center gap-2'>
                                            <p className='font-semibold text-gray-900 text-base'>
                                                {appt.patient?.name || 'Unknown Patient'}
                                            </p>
                                            <span className='text-xs px-2 py-0.5 bg-green-100 text-green-800 border border-green-300 rounded-full font-medium'>
                                                Confirmed
                                            </span>
                                        </div>

                                        <div className='text-xs text-gray-500 space-y-0.5'>
                                            {appt.patient?.patientId && (
                                                <p><span className='font-medium text-gray-600'>Patient ID:</span> {appt.patient.patientId}</p>
                                            )}
                                            {appt.patient?.phone && (
                                                <p><span className='font-medium text-gray-600'>Phone:</span> {appt.patient.phone}</p>
                                            )}
                                            {appt.doctor && (
                                                <p>
                                                    <span className='font-medium text-gray-600'>Doctor:</span>{' '}
                                                    {appt.doctor.name}
                                                    {appt.doctor.speciality ? ` — ${appt.doctor.speciality}` : ''}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Slot details */}
                                    <div className='text-xs text-gray-600 space-y-0.5 sm:text-right'>
                                        <p>
                                            <span className='font-medium'>Date:</span> {formatSlotDate(appt.slotDate)}
                                        </p>
                                        <p>
                                            <span className='font-medium'>Time:</span> {appt.slotTime}
                                        </p>
                                        {appt.payment && (
                                            <p className='text-green-600 font-medium'>Paid</p>
                                        )}
                                    </div>
                                </div>

                                {/* Check In action */}
                                <div className='mt-4 pt-4 border-t flex items-center justify-between'>
                                    <p className='text-xs text-gray-400'>
                                        Appt ID: {appt._id}
                                    </p>
                                    <button
                                        onClick={() => handleCheckIn(appt._id)}
                                        disabled={checkingIn[appt._id]}
                                        className='text-xs px-6 py-1.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all disabled:opacity-60 cursor-pointer font-medium'
                                    >
                                        {checkingIn[appt._id] ? 'Checking In...' : 'Check In'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ConfirmedAppointments
