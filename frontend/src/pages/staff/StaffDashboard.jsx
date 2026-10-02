import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const StaffDashboard = () => {
    const navigate = useNavigate()
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const staffToken = localStorage.getItem('staffToken')
    const staffName = localStorage.getItem('staffName') || 'Staff'
    const staffRole = localStorage.getItem('staffRole') || 'receptionist'

    const [requests, setRequests] = useState([])
    const [loading, setLoading] = useState(true)
    // Track which card has the reject input open, and the typed reason
    const [rejectingId, setRejectingId] = useState(null)
    const [rejectionReason, setRejectionReason] = useState('')
    // Track which cards are mid-submission to disable their buttons
    const [submitting, setSubmitting] = useState({})

    const handleLogout = () => {
        localStorage.removeItem('staffToken')
        localStorage.removeItem('staffRole')
        localStorage.removeItem('staffName')
        navigate('/staff/login')
    }

    const fetchPendingRequests = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get(backendUrl + '/api/appointment-request/pending', {
                headers: { Authorization: `Bearer ${staffToken}` }
            })

            if (data.success) {
                setRequests(data.requests || [])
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
        fetchPendingRequests()
    }, [])

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A'
        const d = new Date(dateStr)
        return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    const handleApprove = async (id) => {
        try {
            setSubmitting(prev => ({ ...prev, [id]: true }))
            const { data } = await axios.patch(
                backendUrl + `/api/appointment-request/${id}/review`,
                { status: 'approved' },
                { headers: { Authorization: `Bearer ${staffToken}` } }
            )

            if (data.success) {
                toast.success('Request approved successfully')
                setRequests(prev => prev.filter(r => r._id !== id))
            } else {
                toast.error(data.message || 'Failed to approve request')
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || 'Could not approve — it may have already been reviewed.')
        } finally {
            setSubmitting(prev => ({ ...prev, [id]: false }))
        }
    }

    const handleRejectOpen = (id) => {
        setRejectingId(id)
        setRejectionReason('')
    }

    const handleRejectCancel = () => {
        setRejectingId(null)
        setRejectionReason('')
    }

    const handleRejectSubmit = async (id) => {
        if (!rejectionReason.trim()) {
            toast.error('Please enter a rejection reason')
            return
        }

        try {
            setSubmitting(prev => ({ ...prev, [id]: true }))
            const { data } = await axios.patch(
                backendUrl + `/api/appointment-request/${id}/review`,
                { status: 'rejected', rejectionReason: rejectionReason.trim() },
                { headers: { Authorization: `Bearer ${staffToken}` } }
            )

            if (data.success) {
                toast.success('Request rejected')
                setRequests(prev => prev.filter(r => r._id !== id))
                setRejectingId(null)
                setRejectionReason('')
            } else {
                toast.error(data.message || 'Failed to reject request')
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || 'Could not reject — it may have already been reviewed.')
        } finally {
            setSubmitting(prev => ({ ...prev, [id]: false }))
        }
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
                        onClick={() => navigate('/staff/confirmed-appointments')}
                        className='text-sm px-4 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 transition-all cursor-pointer'
                    >
                        Confirmed Appointments →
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
                        <p className='text-xl font-semibold text-gray-800'>Pending Appointment Requests</p>
                        <p className='text-xs text-gray-500 mt-0.5'>Requests awaiting review and approval</p>
                    </div>
                    <button
                        onClick={fetchPendingRequests}
                        className='text-xs px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-white transition-all cursor-pointer'
                    >
                        Refresh
                    </button>
                </div>

                {loading ? (
                    <p className='py-12 text-center text-gray-500 text-sm'>Loading pending requests...</p>
                ) : requests.length === 0 ? (
                    <div className='bg-white border rounded-xl p-10 text-center'>
                        <p className='text-gray-700 font-medium'>No pending requests</p>
                        <p className='text-xs text-gray-400 mt-1'>All appointment requests have been handled.</p>
                    </div>
                ) : (
                    <div className='space-y-4'>
                        {requests.map((req) => (
                            <div key={req._id} className='bg-white border rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow'>
                                <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-3'>
                                    {/* Patient info */}
                                    <div className='space-y-1'>
                                        <div className='flex items-center gap-2'>
                                            <p className='font-semibold text-gray-900 text-base'>
                                                {req.patientId?.name || 'Unknown Patient'}
                                            </p>
                                            <span className='text-xs px-2 py-0.5 bg-yellow-100 text-yellow-800 border border-yellow-300 rounded-full font-medium'>
                                                Pending
                                            </span>
                                        </div>

                                        <div className='text-xs text-gray-500 space-y-0.5'>
                                            {req.patientId?.patientId && (
                                                <p><span className='font-medium text-gray-600'>Patient ID:</span> {req.patientId.patientId}</p>
                                            )}
                                            {req.patientId?.phone && (
                                                <p><span className='font-medium text-gray-600'>Phone:</span> {req.patientId.phone}</p>
                                            )}
                                            {req.patientId?.email && (
                                                <p><span className='font-medium text-gray-600'>Email:</span> {req.patientId.email}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Appointment details */}
                                    <div className='text-xs text-gray-600 space-y-0.5 sm:text-right'>
                                        <p className='font-medium text-gray-700 text-sm'>
                                            {req.branchId?.name || 'Clinic Branch'}
                                        </p>
                                        <p>
                                            <span className='font-medium'>Preferred Date:</span> {formatDate(req.preferredDate)}
                                        </p>
                                        <p>
                                            <span className='font-medium'>Preferred Time:</span> {req.preferredTime}
                                        </p>
                                        <p className='text-gray-400'>
                                            Submitted: {formatDate(req.createdAt)}
                                        </p>
                                    </div>
                                </div>

                                {req.reason && (
                                    <div className='mt-3 pt-3 border-t text-xs text-gray-600'>
                                        <span className='font-medium text-gray-700'>Reason: </span>{req.reason}
                                    </div>
                                )}

                                {/* Action area */}
                                <div className='mt-4 pt-4 border-t'>
                                    {rejectingId === req._id ? (
                                        /* Inline reject form */
                                        <div className='space-y-2'>
                                            <input
                                                type='text'
                                                value={rejectionReason}
                                                onChange={(e) => setRejectionReason(e.target.value)}
                                                placeholder='Enter rejection reason (required)'
                                                className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-red-400'
                                                autoFocus
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') handleRejectSubmit(req._id)
                                                    if (e.key === 'Escape') handleRejectCancel()
                                                }}
                                            />
                                            <div className='flex gap-2'>
                                                <button
                                                    onClick={() => handleRejectSubmit(req._id)}
                                                    disabled={submitting[req._id]}
                                                    className='text-xs px-4 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all disabled:opacity-60 cursor-pointer'
                                                >
                                                    {submitting[req._id] ? 'Rejecting...' : 'Confirm Reject'}
                                                </button>
                                                <button
                                                    onClick={handleRejectCancel}
                                                    disabled={submitting[req._id]}
                                                    className='text-xs px-4 py-1.5 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-100 transition-all disabled:opacity-60 cursor-pointer'
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        /* Approve / Reject buttons */
                                        <div className='flex gap-2'>
                                            <button
                                                onClick={() => handleApprove(req._id)}
                                                disabled={submitting[req._id]}
                                                className='text-xs px-5 py-1.5 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all disabled:opacity-60 cursor-pointer font-medium'
                                            >
                                                {submitting[req._id] ? 'Processing...' : 'Approve'}
                                            </button>
                                            <button
                                                onClick={() => handleRejectOpen(req._id)}
                                                disabled={submitting[req._id]}
                                                className='text-xs px-5 py-1.5 border border-red-400 text-red-600 rounded-lg hover:bg-red-50 transition-all disabled:opacity-60 cursor-pointer font-medium'
                                            >
                                                Reject
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default StaffDashboard
