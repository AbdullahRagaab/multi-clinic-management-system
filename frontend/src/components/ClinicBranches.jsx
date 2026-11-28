import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiCalendar, FiClock } from 'react-icons/fi'

const ClinicBranches = () => {
    const { backendUrl } = useContext(AppContext)
    const [branches, setBranches] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchBranches = async () => {
        try {
            setLoading(true)
            const { data } = await axios.get(backendUrl + '/api/branch/list')
            if (data.success) {
                setBranches(data.branches || [])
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
        fetchBranches()
    }, [backendUrl])

    const formatWorkingDays = (days) => {
        if (!days || days.length === 0) return 'Mon - Fri'
        if (Array.isArray(days)) {
            if (days.length > 2) return `${days[0]} - ${days[days.length - 1]}`
            return days.join(', ')
        }
        return days
    }

    const formatWorkingHours = (hours) => {
        if (!hours) return '9:00 AM - 5:00 PM'
        if (typeof hours === 'string') return hours
        if (hours.open && hours.close) return `${hours.open} - ${hours.close}`
        return '9:00 AM - 5:00 PM'
    }

    return (
        <div className='my-16 text-[#262626] md:mx-10 space-y-6'>
            <div className='text-center space-y-2'>
                <h2 className='text-3xl font-medium'>Our Clinic Branches</h2>
                <p className='sm:w-1/2 mx-auto text-center text-sm text-gray-600'>
                    Visit us at any of our convenient locations equipped with modern ophthalmic diagnostic equipment.
                </p>
            </div>

            {loading ? (
                <p className='py-8 text-center text-gray-500 text-sm'>Loading branches...</p>
            ) : branches.length === 0 ? (
                <p className='py-8 text-center text-gray-400 text-sm'>No clinic branches available.</p>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4'>
                    {branches.map((branch) => (
                        <div key={branch._id} className='bg-white border border-[#C9D8FF] rounded-xl p-6 shadow-sm hover:shadow-md transition-all space-y-3'>
                            <div className='flex items-center justify-between border-b pb-3'>
                                <h3 className='text-lg font-bold text-gray-800'>{branch.name}</h3>
                                {branch.code && (
                                    <span className='text-xs px-2.5 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-full font-semibold'>
                                        {branch.code}
                                    </span>
                                )}
                            </div>

                            <div className='text-xs text-gray-600 space-y-2'>
                                <div>
                                    <p className='font-semibold text-gray-700'>Address:</p>
                                    <p className='text-gray-600 mt-0.5'>
                                        {typeof branch.address === 'object'
                                            ? `${branch.address.line1 || ''} ${branch.address.line2 || ''}`
                                            : branch.address || 'Address not specified'}
                                    </p>
                                </div>

                                {branch.phone && (
                                    <div>
                                        <p className='font-semibold text-gray-700'>Phone:</p>
                                        <p className='text-gray-600 mt-0.5'>{branch.phone}</p>
                                    </div>
                                )}

                                <div className='pt-2 border-t flex items-center justify-between text-[11px] text-gray-500'>
                                    <span className='flex items-center gap-1.5'>
                                        <FiCalendar className='text-primary text-xs shrink-0' />
                                        {formatWorkingDays(branch.workingDays)}
                                    </span>
                                    <span className='flex items-center gap-1.5'>
                                        <FiClock className='text-primary text-xs shrink-0' />
                                        {formatWorkingHours(branch.workingHours)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default ClinicBranches
