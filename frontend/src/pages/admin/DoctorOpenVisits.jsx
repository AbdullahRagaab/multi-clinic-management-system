import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const DoctorOpenVisits = () => {
    const { dToken, backendUrl } = useContext(DoctorContext)
    const { slotDateFormat } = useContext(AppContext)
    const navigate = useNavigate()

    const [visits, setVisits] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchOpenVisits = async () => {
        const token = dToken || localStorage.getItem('dToken')
        if (!token) return

        try {
            setLoading(true)
            const headers = {
                dToken: token,
                Authorization: `Bearer ${token}`
            }

            const { data } = await axios.get(backendUrl + '/api/visit/doctor/open', { headers })

            if (data.success) {
                setVisits(data.visits || [])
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
        if (dToken) {
            fetchOpenVisits()
        }
    }, [dToken])

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A'
        const d = new Date(dateStr)
        return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    return (
        <div className='w-full max-w-6xl m-5'>
            <div className='flex items-center justify-between mb-4'>
                <p className='text-lg font-medium text-gray-800'>Active Open Visits</p>
                <button
                    onClick={fetchOpenVisits}
                    className='text-xs px-3 py-1.5 border border-gray-300 rounded-lg text-gray-600 hover:bg-white transition-all cursor-pointer'
                >
                    Refresh
                </button>
            </div>

            {loading ? (
                <p className='py-8 text-center text-gray-500 text-sm'>Loading open visits...</p>
            ) : visits.length === 0 ? (
                <div className='bg-white border rounded-lg p-10 text-center'>
                    <p className='text-gray-700 font-medium'>No open visits found</p>
                    <p className='text-xs text-gray-400 mt-1'>There are currently no checked-in patients waiting for examination.</p>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                    {visits.map((visit) => (
                        <div key={visit._id} className='bg-white border rounded-lg p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4'>
                            <div className='space-y-2'>
                                <div className='flex items-center justify-between border-b pb-2'>
                                    <span className='text-xs font-semibold text-primary px-2.5 py-0.5 bg-blue-50 border border-blue-200 rounded-full'>
                                        {visit.visitNo || 'N/A'}
                                    </span>
                                    <span className='text-xs text-gray-500'>
                                        {formatDate(visit.visitDate)}
                                    </span>
                                </div>

                                <div>
                                    <p className='text-base font-semibold text-gray-800'>
                                        {visit.patientId?.name || 'Unknown Patient'}
                                    </p>
                                    <div className='text-xs text-gray-500 space-y-0.5 mt-1'>
                                        {visit.patientId?.patientId && (
                                            <p><span className='font-medium text-gray-600'>Patient ID:</span> {visit.patientId.patientId}</p>
                                        )}
                                        {visit.patientId?.phone && (
                                            <p><span className='font-medium text-gray-600'>Phone:</span> {visit.patientId.phone}</p>
                                        )}
                                        <p><span className='font-medium text-gray-600'>Branch:</span> {visit.branchId?.name || 'Clinic Branch'}</p>
                                        {visit.chiefComplaint && (
                                            <p><span className='font-medium text-gray-600'>Chief Complaint:</span> {visit.chiefComplaint}</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate(`/doctor-visit/${visit._id}`)}
                                className='w-full bg-primary text-white py-2 rounded-lg text-xs font-medium hover:bg-primary/90 transition-all cursor-pointer text-center'
                            >
                                Start Exam →
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default DoctorOpenVisits
