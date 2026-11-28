import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FiArrowLeft } from 'react-icons/fi'

const MyPrescriptions = () => {
    const { backendUrl, token } = useContext(AppContext)
    const navigate = useNavigate()

    const [prescriptions, setPrescriptions] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchMyPrescriptions = async () => {
        const authToken = localStorage.getItem('token') || token
        if (!authToken) {
            toast.error('Please login to view your prescriptions')
            return navigate('/login')
        }

        try {
            setLoading(true)
            const headers = {
                token: authToken,
                Authorization: `Bearer ${authToken}`
            }

            const { data } = await axios.get(backendUrl + '/api/visit/prescriptions/mine', { headers })

            if (data.success) {
                setPrescriptions(data.prescriptions || [])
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
        fetchMyPrescriptions()
    }, [backendUrl, token])

    const formatDate = (dateStr) => {
        if (!dateStr) return 'N/A'
        const d = new Date(dateStr)
        return isNaN(d.getTime()) ? dateStr : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }

    const hasSpectacleRx = (spec) => {
        if (!spec) return false
        return (
            (spec.OD && (spec.OD.sphere !== undefined || spec.OD.cylinder !== undefined || spec.OD.axis !== undefined)) ||
            (spec.OS && (spec.OS.sphere !== undefined || spec.OS.cylinder !== undefined || spec.OS.axis !== undefined))
        )
    }

    return (
        <div className='max-w-4xl mx-auto'>
            <div className='flex items-center justify-between pb-3 mt-12 border-b'>
                <p className='text-lg font-medium text-gray-600'>My Prescriptions</p>
                <button
                    onClick={() => navigate('/my-medical-profile')}
                    className='text-xs text-blue-600 hover:underline cursor-pointer flex items-center gap-1'
                >
                    <FiArrowLeft />
                    <span>Back to Medical Profile</span>
                </button>
            </div>

            {loading ? (
                <p className='py-8 text-center text-gray-500 text-sm'>Loading your prescriptions...</p>
            ) : prescriptions.length === 0 ? (
                <div className='flex flex-col items-center justify-center py-12 gap-3 text-center'>
                    <p className='text-gray-500 font-medium'>No prescriptions found.</p>
                    <p className='text-xs text-gray-400 max-w-sm'>
                        Your doctor will issue prescriptions during your clinic visits. They will appear here automatically.
                    </p>
                </div>
            ) : (
                <div className='divide-y divide-gray-200 mt-4 space-y-6'>
                    {prescriptions.map((item) => (
                        <div key={item._id} className='pt-6 first:pt-0 space-y-4'>
                            {/* Card Header */}
                            <div className='flex flex-col sm:flex-row sm:items-center justify-between bg-gray-50 p-4 rounded-lg border gap-2'>
                                <div>
                                    <p className='text-base font-semibold text-gray-800'>
                                        Doctor: {item.doctorId?.name || 'Dr. Eye Specialist'}
                                    </p>
                                    <p className='text-xs text-gray-500'>{item.doctorId?.speciality || 'Ophthalmology'}</p>
                                </div>
                                <div className='text-xs text-gray-600 space-y-0.5 text-left sm:text-right'>
                                    <p><span className='font-medium'>Visit No:</span> {item.visitId?.visitNo || 'N/A'}</p>
                                    <p><span className='font-medium'>Prescribed:</span> {formatDate(item.prescriptionDate || item.createdAt)}</p>
                                    {item.validUntil && (
                                        <p className='text-blue-600 font-medium'>Valid Until: {formatDate(item.validUntil)}</p>
                                    )}
                                </div>
                            </div>

                            {/* Medications */}
                            {item.medications && item.medications.length > 0 && (
                                <div>
                                    <p className='text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2'>Medications</p>
                                    <div className='overflow-x-auto border rounded-lg'>
                                        <table className='w-full text-xs text-left text-gray-600'>
                                            <thead className='bg-gray-100 text-gray-700 font-semibold border-b'>
                                                <tr>
                                                    <th className='p-2.5'>Medication</th>
                                                    <th className='p-2.5'>Dose</th>
                                                    <th className='p-2.5'>Frequency</th>
                                                    <th className='p-2.5'>Duration</th>
                                                </tr>
                                            </thead>
                                            <tbody className='divide-y'>
                                                {item.medications.map((med, idx) => (
                                                    <tr key={idx} className='hover:bg-gray-50'>
                                                        <td className='p-2.5 font-medium text-gray-800'>{med.name}</td>
                                                        <td className='p-2.5'>{med.dose || '-'}</td>
                                                        <td className='p-2.5'>{med.frequency || '-'}</td>
                                                        <td className='p-2.5'>{med.duration || '-'}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Spectacle Rx */}
                            {hasSpectacleRx(item.spectacleRx) && (
                                <div>
                                    <p className='text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2'>Eyeglass Prescription (Spectacle Rx)</p>
                                    <div className='overflow-x-auto border rounded-lg'>
                                        <table className='w-full text-xs text-center text-gray-600'>
                                            <thead className='bg-gray-100 text-gray-700 font-semibold border-b'>
                                                <tr>
                                                    <th className='p-2.5 text-left'>Eye</th>
                                                    <th className='p-2.5'>Sphere (SPH)</th>
                                                    <th className='p-2.5'>Cylinder (CYL)</th>
                                                    <th className='p-2.5'>Axis</th>
                                                </tr>
                                            </thead>
                                            <tbody className='divide-y'>
                                                <tr>
                                                    <td className='p-2.5 font-semibold text-left text-gray-800'>Right Eye (OD)</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OD?.sphere ?? '-'}</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OD?.cylinder ?? '-'}</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OD?.axis ?? '-'}</td>
                                                </tr>
                                                <tr>
                                                    <td className='p-2.5 font-semibold text-left text-gray-800'>Left Eye (OS)</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OS?.sphere ?? '-'}</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OS?.cylinder ?? '-'}</td>
                                                    <td className='p-2.5'>{item.spectacleRx.OS?.axis ?? '-'}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}

                            {/* Instructions */}
                            {item.instructions && (
                                <div className='p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-900'>
                                    <span className='font-semibold'>Doctor Instructions:</span> {item.instructions}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyPrescriptions
