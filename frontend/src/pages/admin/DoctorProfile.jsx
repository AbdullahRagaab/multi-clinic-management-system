import React, { useContext, useEffect, useState } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'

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

    return profileData && (
        <div>
            <div className='flex flex-col gap-4 m-5'>
                <div>
                    <img className='bg-primary/80 w-full sm:max-w-64 rounded-lg' src={profileData.image} alt="" />
                </div>

                <div className='flex-1 border border-stone-100 rounded-lg p-8 py-7 bg-white'>

                    {/* ----- Doc Info : name, degree, experience ----- */}
                    <p className='flex items-center gap-2 text-3xl font-medium text-gray-700'>
                        {isEdit ? (
                            <input
                                type='text'
                                className='border rounded px-2 py-1 text-2xl font-medium text-gray-800'
                                onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                                value={profileData.name}
                            />
                        ) : (
                            profileData.name
                        )}
                    </p>
                    <div className='flex items-center gap-2 mt-1 text-gray-600'>
                        <p>{profileData.degree} - {profileData.speciality}</p>
                        <button className='py-0.5 px-2 border text-xs rounded-full'>{profileData.experience}</button>
                    </div>

                    {/* ----- Email & Password Fields ----- */}
                    <div className='mt-3 space-y-2 text-sm text-gray-700'>
                        <div className='flex items-center gap-2'>
                            <span className='font-medium text-gray-600 w-24'>Email:</span>
                            {isEdit ? (
                                <input
                                    type='email'
                                    className='border rounded px-2 py-1 text-sm bg-gray-50 focus:bg-white'
                                    onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                                    value={profileData.email || ''}
                                />
                            ) : (
                                <span>{profileData.email || 'N/A'}</span>
                            )}
                        </div>

                        {isEdit && (
                            <div className='flex items-center gap-2'>
                                <span className='font-medium text-gray-600 w-24'>New Password:</span>
                                <input
                                    type='password'
                                    placeholder='Leave blank to keep current'
                                    className='border rounded px-2 py-1 text-sm bg-gray-50 focus:bg-white w-64'
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        )}
                    </div>

                    {/* ----- Doc About ----- */}
                    <div>
                        <p className='flex items-center gap-1 text-sm font-medium text-[#262626] mt-4'>About :</p>
                        <p className='text-sm text-gray-600 max-w-[700px] mt-1'>
                            {
                                isEdit
                                    ? <textarea onChange={(e) => setProfileData(prev => ({ ...prev, about: e.target.value }))} type='text' className='w-full border rounded outline-primary p-2' rows={6} value={profileData.about || ''} />
                                    : profileData.about
                            }
                        </p>
                    </div>

                    <p className='text-gray-600 font-medium mt-4'>
                        Appointment fee: <span className='text-gray-800'>{currency} {isEdit ? <input type='number' className='border rounded px-2 py-0.5' onChange={(e) => setProfileData(prev => ({ ...prev, fees: e.target.value }))} value={profileData.fees} /> : profileData.fees}</span>
                    </p>

                    <div className='flex gap-2 py-2 text-sm'>
                        <p className='font-medium text-gray-600'>Address:</p>
                        <p className='text-sm'>
                            {isEdit ? <input type='text' className='border rounded px-2 py-0.5 mb-1 block' onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={profileData.address?.line1 || ''} /> : profileData.address?.line1}
                            {isEdit ? <input type='text' className='border rounded px-2 py-0.5 block' onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={profileData.address?.line2 || ''} /> : profileData.address?.line2}
                        </p>
                    </div>

                    {
                        isEdit
                            ? <button onClick={updateProfile} className='px-6 py-1.5 bg-primary text-white text-xs font-semibold rounded-full mt-5 hover:bg-primary/90 transition-all cursor-pointer'>Save Profile</button>
                            : <button onClick={() => setIsEdit(prev => !prev)} className='px-6 py-1.5 border border-primary text-xs font-medium rounded-full mt-5 hover:bg-primary hover:text-white transition-all cursor-pointer'>Edit Profile</button>
                    }

                </div>
            </div>
        </div>
    )
}

export default DoctorProfile
