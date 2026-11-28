import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'
import { FiEdit2, FiCheck, FiX, FiMail, FiLock, FiDollarSign, FiMapPin, FiInfo } from 'react-icons/fi'

const DoctorProfile = () => {
    const { dToken, profileData, setProfileData, getProfileData } = useContext(DoctorContext)
    const { currency, backendUrl } = useContext(AppContext)
    const [isEdit, setIsEdit] = useState(false)
    const [password, setPassword] = useState('')

    const updateProfile = async () => {
        const token = dToken || localStorage.getItem('dToken')
        try {
            const updateData = {
                name: profileData.name,
                email: profileData.email,
                address: profileData.address,
                fees: profileData.fees,
                about: profileData.about,
                available: profileData.available,
            }

            if (password.trim() !== '') {
                updateData.password = password.trim()
            }

            const headers = {
                dToken: token,
                Authorization: `Bearer ${token}`
            }

            const { data } = await axios.put(backendUrl + '/api/doctor/update-profile', updateData, { headers })

            if (data.success) {
                toast.success(data.message || 'Profile updated successfully')
                setIsEdit(false)
                setPassword('')
                getProfileData()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
            console.log(error)
        }
    }

    useEffect(() => {
        if (dToken) {
            getProfileData()
        }
    }, [dToken])

    if (!profileData) {
        return (
            <div className='p-8 text-center text-gray-500 text-sm'>
                Loading doctor profile...
            </div>
        )
    }

    return (
        <div className='p-4 sm:p-6 lg:p-8 space-y-6 max-w-6xl'>
            {/* Header */}
            <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-3'>
                <div>
                    <h1 className='text-2xl font-bold text-gray-800'>Doctor Profile</h1>
                    <p className='text-xs text-gray-500 mt-0.5'>Manage your professional credentials, clinic fees, and availability</p>
                </div>
                <div>
                    {isEdit ? (
                        <div className='flex items-center gap-2'>
                            <button
                                onClick={updateProfile}
                                className='px-5 py-2 bg-primary hover:bg-primary/90 text-white text-xs font-semibold rounded-full transition-all cursor-pointer flex items-center gap-1.5 shadow-sm'
                            >
                                <FiCheck className='text-sm' />
                                <span>Save Changes</span>
                            </button>
                            <button
                                onClick={() => { setIsEdit(false); setPassword(''); getProfileData() }}
                                className='px-4 py-2 border border-gray-300 text-gray-600 hover:bg-gray-100 rounded-full text-xs font-medium transition-all cursor-pointer flex items-center gap-1'
                            >
                                <FiX className='text-sm' />
                                <span>Cancel</span>
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsEdit(true)}
                            className='px-5 py-2 border border-primary text-primary hover:bg-primary hover:text-white rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5'
                        >
                            <FiEdit2 className='text-xs' />
                            <span>Edit Profile</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Profile Content */}
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                {/* Left Column: Avatar & Summary Card */}
                <div className='bg-white border border-[#C9D8FF] rounded-xl p-6 shadow-sm flex flex-col items-center text-center space-y-4'>
                    <div className='relative'>
                        <img
                            className='w-36 h-36 rounded-full object-cover border-4 border-primary/10 shadow-sm bg-[#EAEFFF]'
                            src={profileData.image}
                            alt={profileData.name}
                        />
                    </div>

                    <div>
                        <h2 className='text-xl font-bold text-gray-800'>{profileData.name}</h2>
                        <p className='text-xs font-semibold text-primary mt-1'>
                            {profileData.degree} - {profileData.speciality}
                        </p>
                    </div>

                    <div className='flex items-center gap-2 flex-wrap justify-center'>
                        {profileData.experience && (
                            <span className='px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium border border-gray-200'>
                                {profileData.experience} Experience
                            </span>
                        )}
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                                profileData.available
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-gray-100 text-gray-600 border-gray-200'
                            }`}
                        >
                            {profileData.available ? 'Available' : 'Unavailable'}
                        </span>
                    </div>

                    {isEdit && (
                        <div className='w-full pt-3 border-t text-left'>
                            <label className='flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700'>
                                <input
                                    type='checkbox'
                                    checked={profileData.available}
                                    onChange={(e) => setProfileData((prev) => ({ ...prev, available: e.target.checked }))}
                                    className='rounded text-primary focus:ring-primary w-4 h-4'
                                />
                                <span>Accepting Appointments</span>
                            </label>
                        </div>
                    )}
                </div>

                {/* Right Column: Details & Edit Form */}
                <div className='lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 sm:p-8 shadow-sm space-y-6'>
                    {/* Basic Info */}
                    <div className='space-y-4'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-2 flex items-center gap-1.5'>
                            <FiInfo /> Basic Information
                        </p>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div>
                                <label className='block text-xs font-medium text-gray-600 mb-1'>Full Name</label>
                                {isEdit ? (
                                    <input
                                        type='text'
                                        className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                        value={profileData.name}
                                        onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                                    />
                                ) : (
                                    <p className='text-sm font-semibold text-gray-800 py-1.5'>{profileData.name}</p>
                                )}
                            </div>

                            <div>
                                <label className='block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1'>
                                    <FiDollarSign className='text-gray-400' /> Consultation Fee
                                </label>
                                {isEdit ? (
                                    <input
                                        type='number'
                                        className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                        value={profileData.fees}
                                        onChange={(e) => setProfileData((prev) => ({ ...prev, fees: e.target.value }))}
                                    />
                                ) : (
                                    <p className='text-sm font-semibold text-gray-800 py-1.5'>
                                        {currency} {profileData.fees}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Contact & Security */}
                    <div className='space-y-4'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-2 flex items-center gap-1.5'>
                            <FiMail /> Credentials & Contact
                        </p>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                            <div>
                                <label className='block text-xs font-medium text-gray-600 mb-1'>Email Address</label>
                                {isEdit ? (
                                    <input
                                        type='email'
                                        className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                        value={profileData.email || ''}
                                        onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                                    />
                                ) : (
                                    <p className='text-sm text-gray-800 py-1.5'>{profileData.email || 'N/A'}</p>
                                )}
                            </div>

                            {isEdit && (
                                <div>
                                    <label className='block text-xs font-medium text-gray-600 mb-1 flex items-center gap-1'>
                                        <FiLock className='text-gray-400' /> New Password
                                    </label>
                                    <input
                                        type='password'
                                        placeholder='Leave blank to keep unchanged'
                                        className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Clinic Address */}
                    <div className='space-y-4'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-2 flex items-center gap-1.5'>
                            <FiMapPin /> Practice Address
                        </p>
                        {isEdit ? (
                            <div className='space-y-2'>
                                <input
                                    type='text'
                                    placeholder='Address Line 1'
                                    className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                    value={profileData.address?.line1 || ''}
                                    onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                                />
                                <input
                                    type='text'
                                    placeholder='Address Line 2'
                                    className='w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary'
                                    value={profileData.address?.line2 || ''}
                                    onChange={(e) => setProfileData((prev) => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                                />
                            </div>
                        ) : (
                            <p className='text-sm text-gray-700 leading-relaxed'>
                                {profileData.address?.line1 || ''} {profileData.address?.line2 || ''}
                            </p>
                        )}
                    </div>

                    {/* About / Bio */}
                    <div className='space-y-4'>
                        <p className='text-xs font-bold text-gray-400 uppercase tracking-wider border-b pb-2'>
                            About Doctor
                        </p>
                        {isEdit ? (
                            <textarea
                                rows='4'
                                className='w-full border border-gray-300 rounded-lg p-3 text-xs focus:outline-none focus:border-primary resize-none'
                                value={profileData.about || ''}
                                onChange={(e) => setProfileData((prev) => ({ ...prev, about: e.target.value }))}
                            />
                        ) : (
                            <p className='text-xs text-gray-600 leading-relaxed'>
                                {profileData.about || 'No biography provided.'}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DoctorProfile
