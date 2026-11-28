import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiArrowLeft } from 'react-icons/fi'

const MyFollowUps = () => {
    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [followUps, setFollowUps] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchMyFollowUps = async () => {
        const authToken = localStorage.getItem('token') || token
        if (!authToken) {
            toast.error('Please login to view your follow-ups')
            return navigate('/login')
        }

        try {
            setLoading(true)
            const headers = {
                token: authToken,
                Authorization: `Bearer ${authToken}`
            }

            const { data } = await axios.get(backendUrl + '/api/visit/followups/mine', { headers })

            if (data.success) {
                setFollowUps(data.followUps || [])
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchMyFollowUps()
    }, [backendUrl, token])

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A'
        const d = new Date(dateStr)
        return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    const getPriorityBadge = (priority) => {
        switch (priority) {
            case 'high':
                return <span className='px-2.5 py-0.5 text-xs font-semibold rounded-full bg-red-100 text-red-700 border border-red-300'>High Priority</span>
            case 'low':
                return <span className='px-2.5 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600 border border-gray-300'>Low Priority</span>
            case 'normal':
            default:
                return <span className='px-2.5 py-0.5 text-xs font-medium rounded-full bg-blue-100 text-blue-700 border border-blue-300'>Normal Priority</span>
        }
    }

    const getStatusBadge = (status) => {
        switch (status) {
            case 'scheduled':
                return <span className='px-2.5 py-0.5 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 border border-blue-300'>Scheduled</span>
            case 'completed':
                return <span className='px-2.5 py-0.5 text-xs font-semibold rounded-full bg-green-100 text-green-800 border border-green-300'>Completed</span>
            case 'cancelled':
                return <span className='px-2.5 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-700 border border-gray-300'>Cancelled</span>
            case 'pending':
            default:
                return <span className='px-2.5 py-0.5 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800 border border-yellow-300'>Pending</span>
        }
    }

    return (
        <div className='max-w-4xl mx-auto'>
            <div className='flex items-center justify-between pb-3 mt-12 border-b'>
                <p className='text-lg font-medium text-gray-600'>My Recommended Follow-ups</p>
                <button
                    onClick={() => navigate('/my-medical-profile')}
                    className='text-xs text-blue-600 hover:underline cursor-pointer flex items-center gap-1'
                >
                    <FiArrowLeft />
                    <span>Back to Medical Profile</span>
                </button>
            </div>

            {loading ? (
                <p className='py-8 text-center text-gray-500 text-sm'>Loading your follow-ups...</p>
            ) : followUps.length === 0 ? (
                <div className='flex flex-col items-center justify-center py-12 gap-3 text-center'>
                    <p className='text-gray-500 font-medium'>No scheduled follow-ups.</p>
                    <p className='text-xs text-gray-400 max-w-sm'>
                        When your doctor recommends a follow-up visit after an examination, it will be listed here.
                    </p>
                </div>
            ) : (
                <div className='divide-y divide-gray-200 mt-4'>
                    {followUps.map((item) => (
                        <div key={item._id} className='py-5 space-y-2'>
                            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2'>
                                <div className='flex items-center gap-2 flex-wrap'>
                                    <p className='text-base font-semibold text-gray-800'>
                                        Due Date: {formatDate(item.dueDate)}
                                    </p>
                                    {getPriorityBadge(item.priority)}
                                    {getStatusBadge(item.status)}
                                </div>
                                <p className='text-xs text-gray-500'>
                                    Source Visit: {item.sourceVisitId?.visitNo || 'N/A'} ({formatDate(item.sourceVisitId?.visitDate)})
                                </p>
                            </div>

                            <div className='text-sm text-gray-600 space-y-1'>
                                <p><span className='font-medium text-gray-700'>Doctor:</span> {item.doctorId?.name || 'Doctor'} ({item.doctorId?.speciality || 'Ophthalmology'})</p>
                                <p><span className='font-medium text-gray-700'>Clinic Branch:</span> {item.branchId?.name || 'Clinic'}</p>
                                {item.reason && <p><span className='font-medium text-gray-700'>Reason:</span> {item.reason}</p>}
                                {item.notes && (
                                    <div className='mt-2 p-2.5 bg-gray-50 border rounded text-xs text-gray-700'>
                                        <span className='font-semibold'>Notes:</span> {item.notes}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyFollowUps
