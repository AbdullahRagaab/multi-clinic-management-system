import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    // Clinic has a single eye specialist
    const doctor = doctors && doctors.length > 0 ? doctors[0] : null

    return (
        <div className='flex flex-col items-center gap-4 my-16 text-[#262626] md:mx-10'>
            <h1 className='text-3xl font-medium'>Our Eye Care Specialist</h1>
            <p className='sm:w-1/3 text-center text-sm text-gray-600'>
                Book your comprehensive eye examination with our dedicated clinical specialist.
            </p>

            {doctor ? (
                <div
                    onClick={() => { navigate('/book-appointment-request'); scrollTo(0, 0) }}
                    className='w-full max-w-lg border border-[#C9D8FF] rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-300 bg-white flex flex-col sm:flex-row items-center p-6 gap-6 mt-4'
                >
                    <img
                        className='w-32 h-32 rounded-full object-cover bg-[#EAEFFF] border-2 border-primary/20 shrink-0'
                        src={doctor.image}
                        alt={doctor.name}
                    />
                    <div className='flex-1 text-center sm:text-left space-y-1.5'>
                        <p className='text-xl font-bold text-[#262626]'>{doctor.name}</p>
                        <p className='text-sm text-primary font-medium'>
                            {doctor.speciality} {doctor.degree ? `· ${doctor.degree}` : ''}
                        </p>
                        {doctor.experience && (
                            <p className='text-xs text-gray-500'>{doctor.experience} experience</p>
                        )}
                        <button className='mt-2 bg-primary text-white text-xs px-5 py-2 rounded-full font-medium hover:bg-primary/90 transition-all'>
                            Book Appointment
                        </button>
                    </div>
                </div>
            ) : (
                <div className='text-center py-8 text-gray-400 text-sm'>
                    Loading specialist information...
                </div>
            )}

            <button
                onClick={() => { navigate('/book-appointment-request'); scrollTo(0, 0) }}
                className='bg-[#EAEFFF] text-gray-700 px-10 py-3 rounded-full mt-4 cursor-pointer font-medium hover:bg-primary hover:text-white transition-all text-sm'
            >
                Request Appointment Online
            </button>
        </div>
    )
}

export default TopDoctors